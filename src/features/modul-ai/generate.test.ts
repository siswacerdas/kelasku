import { describe, expect, it } from "vitest";
import { lengkapModul } from "../modul/fixture";
import { newScaffold, scaffoldId, type ScaffoldDoc } from "../scaffold/model";
import { emptyTp, type TpDoc } from "../tp/model";
import type { Deps, ModelReq } from "../rpm-ai/types";
import { mergedProfile } from "../scaffold/model";
import { buildModulGenInput } from "./context";
import { buildModulLibraryPayload, enforcePolicy, generateModulCore, repairable, subunitOf } from "./generate";
import type { ModulGenInput } from "./types";
import { validateModulGenInput } from "./validate";

const gold = lengkapModul();
const input: ModulGenInput = {
  meta: { mapelId: "ppkn", mapelNama: "PPKn", grade: 5, semester: 1, judulUnit: "", format: "cetak", islami: true },
  tp: { kko: "Menjelaskan", objek: "alasan aturan", konten: "norma", bukti: "tulisan", caraAsesmen: "esai pendek dengan rubrik", tidakDipakai: "" },
  cp: "CP resmi", elemenPak: "", profil: [], alternatif: { nama: "Alternatif 1", jenis: "bertahap-tunggal", rasional: "cocok jika heterogen" },
  tangga: gold.subunit.map((s) => ({ kompetensi: s.judul, materi: "m", mengapa: "x", tandaBerhasil: "y", bobot: "wajib", bantuan: "sedang", skala: "", media: "" })), scaffold: {}, arahan: "",
};
const SYSTEM = [{ text: "sistem", cache: true }];

const planOf = () => ({
  judul: gold.judul, pengantar: gold.pengantar, produk: gold.produk, dimensiFokus: gold.dimensiFokus, asesmenAwal: gold.asesmenAwal, asesmenAkhir: gold.asesmenAkhir, refleksiAkhir: gold.refleksiAkhir, glosarium: gold.glosarium,
  rencana: gold.subunit.map((s) => ({ judul: s.judul, peran: "pendalaman", aktivitasJenis: s.aktivitas[0].jenis, komposisiFormatif: s.formatif.map((f) => f.jenis), ide: "ide" })),
});

function fake(opts: { subunit?: (k: number, s: ReturnType<typeof structuredClone<typeof gold.subunit[0]>>) => void; patch?: (req: ModelReq) => unknown } = {}) {
  const calls: ModelReq[] = [];
  const deps: Deps = {
    system: SYSTEM,
    callModel: async (req) => {
      calls.push(req);
      const usage = { input: 100, output: 50 };
      if (req.tool.name === "susun_rencana_unit") return { input: planOf(), usage };
      if (req.tool.name === "susun_subunit") {
        const k = Number(/SUBUNIT_INDEKS=(\d+)/.exec(req.user)![1]) - 1;
        const s = structuredClone(gold.subunit[k]);
        opts.subunit?.(k, s as never);
        return { input: s, usage };
      }
      return { input: opts.patch ? opts.patch(req) : {}, usage };
    },
  };
  return { deps, calls };
}

describe("generateModulCore (AI-1)", () => {
  it("jalur normal: rencana lebih dulu, lalu satu panggilan per subunit; lolos ceklis; audit pintu masuk kosong", async () => {
    const { deps, calls } = fake();
    const r = await generateModulCore(input, deps);
    expect(calls[0].tool.name).toBe("susun_rencana_unit");
    expect(calls.slice(1).map((c) => c.tool.name)).toEqual(Array(4).fill("susun_subunit"));
    expect(r.repaired).toBe(false);
    expect(r.issues).toEqual([]);
    expect(r.modul.subunit).toHaveLength(4);
    expect(r.modul.jumlahTangga).toBe(4);
    expect(r.modul.subunit.map((s) => s.judul)).toEqual(gold.subunit.map((s) => s.judul));
    expect(r.modul.pintuMasuk).toEqual({ sederhana: false, toleran: false, kkoSama: false, fondasi: false });
    expect(r.usage).toMatchObject({ calls: 5, input: 500, output: 250 });
    expect(calls.every((c) => c.system === SYSTEM)).toBe(true);
  });
  it("tiap subunit menerima rencana unit, nomornya, dan judul subunit sebelumnya untuk jembatan", async () => {
    const { deps, calls } = fake();
    await generateModulCore(input, deps);
    const third = calls.find((c) => c.user.includes("SUBUNIT_INDEKS=3"))!;
    expect(third.user).toContain("subunit ke-3 dari 4");
    expect(third.user).toContain(gold.subunit[1].judul);
    expect(calls.find((c) => c.user.includes("SUBUNIT_INDEKS=1"))!.user).toContain("Materi Pintu Masuk");
    expect(calls.find((c) => c.user.includes("SUBUNIT_INDEKS=4"))!.user).toContain("subunit akhir");
  });
  it("pelanggaran memicu tepat satu perbaikan yang mengganti subunit utuh, lalu lolos", async () => {
    const { deps, calls } = fake({ subunit: (k, s) => { if (k === 2) s.refleksi = ["Hanya satu?"]; }, patch: () => ({ subunit: [{ index: 3, ...gold.subunit[2] }] }) });
    const r = await generateModulCore(input, deps);
    expect(calls.filter((c) => c.tool.name === "perbaiki_modul")).toHaveLength(1);
    expect(calls.at(-1)!.user).toContain("MOD-08");
    expect(r.repaired).toBe(true);
    expect(r.issues).toEqual([]);
    expect(r.modul.subunit[2].refleksi).toHaveLength(2);
  });
  it("bila perbaikan gagal, sisa temuan dilaporkan dan hasil tetap draf", async () => {
    const { deps } = fake({ subunit: (k, s) => { if (k === 1) s.refleksi = [""]; }, patch: () => ({}) });
    const r = await generateModulCore(input, deps);
    expect(r.issues.some((i) => i.code === "MOD-08")).toBe(true);
    const p = buildModulLibraryPayload(r, { uid: "u1", model: "m", promptVersion: "v" });
    expect(p.status).toBe("draf");
    expect(p.tpId).toBe("");
    expect(p.ai.remaining).toContain("MOD-08");
  });
  it("penjaga kebijakan menang atas keluaran model: PAK, Islami, dan interaktif mengikuti masukan admin", async () => {
    const { deps } = fake({ subunit: (_k, s) => { s.pakWujud = "dipaksakan"; s.nilaiIslami = ["x"]; s.aktivitas[0].interaktif = true; s.aktivitas[0].padananCetak = "z"; } });
    const r = await generateModulCore({ ...input, meta: { ...input.meta, islami: false, format: "cetak" }, elemenPak: "" }, deps);
    for (const s of r.modul.subunit) { expect(s.pakWujud).toBe(""); expect(s.nilaiIslami).toEqual([]); expect(s.aktivitas.every((a) => !a.interaktif && a.padananCetak === "")).toBe(true); }
    expect(r.modul.elemenPak).toBe("");
  });
  it("jumlah subunit mengikuti jumlah tangga walau model tidak patuh pada rencana", async () => {
    const three = { ...input, tangga: input.tangga.slice(0, 3) };
    const { deps, calls } = fake();
    const r = await generateModulCore(three, deps);
    expect(calls.filter((c) => c.tool.name === "susun_subunit")).toHaveLength(3);
    expect(r.modul.subunit).toHaveLength(3);
    expect(r.modul.jumlahTangga).toBe(3);
  });
  it("kegagalan klien model disebarkan (tidak ada hasil setengah jadi)", async () => {
    const deps: Deps = { system: SYSTEM, callModel: async () => { throw new Error("jaringan"); } };
    await expect(generateModulCore(input, deps)).rejects.toThrow("jaringan");
  });
});

describe("halaman guru dan beberapa aktivitas", () => {
  it("halaman informasi guru disusun dari masukan (CP salinan, TP admin, materi dari judul subunit), bukan dari model", async () => {
    const r = await generateModulCore(input, fake().deps);
    expect(r.modul.halamanGuru.cp).toBe("CP resmi");
    expect(r.modul.halamanGuru.tp[0]).toMatchObject({ kode: "TP-01", asesmen: "esai pendek dengan rubrik" });
    expect(r.modul.halamanGuru.tp[0].teks).toMatch(/^Peserta didik dapat menjelaskan alasan aturan/);
    expect(r.modul.halamanGuru.materi.slice(0, 4)).toEqual(gold.subunit.map((s) => s.judul));
  });
  it("beberapa aktivitas per subunit dari model dipertahankan, termasuk durasi dan kode", async () => {
    const { deps } = fake({ subunit: (k, s) => { if (k === 0) s.aktivitas = [...s.aktivitas, { ...s.aktivitas[0], kode: "1.1.B", durasi: 15 }] as never; } });
    const r = await generateModulCore(input, deps);
    expect(r.modul.subunit[0].aktivitas).toHaveLength(2);
    expect(r.modul.subunit[0].aktivitas[1]).toMatchObject({ kode: "1.1.B", durasi: 15 });
  });
});

describe("pembantu", () => {
  it("subunitOf menormalkan keluaran model yang bentuknya meleset", () => {
    const s = subunitOf({ judul: 5, pemantik: "bukan array", aktivitas: { jenis: "ngawur", interaktif: "ya", durasi: "x" }, formatif: [{ jenis: "aneh", teks: "x", opsi: ["a", "b"], poin: "2", tingkat: "ngawur" }] });
    expect(s.judul).toBe("5");
    expect(s.pemantik).toEqual([]);
    expect(s.aktivitas[0]).toMatchObject({ jenis: "", interaktif: false, durasi: 0 });
    expect(s.aktivitas.every((a) => !a.interaktif && a.padananCetak === "")).toBe(true);
    expect(s.formatif[0]).toMatchObject({ jenis: "isian", opsi: "a\nb", poin: 2, tingkat: "" });
  });
  it("enforcePolicy membuang konfirmasi pintu masuk, repairable mengabaikannya", () => {
    expect(enforcePolicy(gold, input).pintuMasuk.sederhana).toBe(false);
    expect(repairable([{ code: "MOD-05", level: "warn", message: "Konfirmasi 4 kriteria" }, { code: "MOD-08", level: "error", message: "refleksi" }]).map((i) => i.code)).toEqual(["MOD-08"]);
  });
});

describe("validateModulGenInput dan buildModulGenInput", () => {
  it("menerima masukan sah dan menolak yang tidak sah", () => {
    expect(validateModulGenInput(input).tangga).toHaveLength(4);
    expect(() => validateModulGenInput({ ...input, tangga: [] })).toThrow(/tangga/);
    expect(() => validateModulGenInput({ ...input, meta: { ...input.meta, grade: 9 } })).toThrow(/Kelas/);
    expect(() => validateModulGenInput({ ...input, tangga: Array(9).fill(input.tangga[0]) })).toThrow(/maksimal 8/);
    expect(() => validateModulGenInput({ ...input, arahan: "x".repeat(2001) })).toThrow(/Arahan/);
    expect(() => validateModulGenInput({ ...input, cp: "x".repeat(90000) })).toThrow();
    expect(() => validateModulGenInput(null)).toThrow();
  });
  it("masukan dari scaffold: jumlah tangga mengikuti alternatif dan lolos validasi", () => {
    const tp: TpDoc = { ...emptyTp(), id: "tp1", status: "siap", mapelId: "ppkn", grade: 5, kko: "Menjelaskan", objek: "alasan aturan", konten: "norma", bukti: "tulisan", jp: 6, caraAsesmen: "esai" };
    const sc: ScaffoldDoc = { ...newScaffold(tp, "k1"), id: scaffoldId("tp1", "k1"), status: "siap" };
    sc.alternatif[0].tangga = [{ ...sc.alternatif[0].tangga[0], kompetensi: "A" }, { ...sc.alternatif[0].tangga[0], kompetensi: "B" }, { ...sc.alternatif[0].tangga[0], kompetensi: "C" }];
    const g = buildModulGenInput({ tp, scaffold: sc, altIdx: 0, mapelNama: "PPKn", cpText: "CP", profile: mergedProfile({}, {}), judulUnit: "", format: "cetak", islami: true, elemenPak: "", arahan: "" });
    expect(g.tangga.map((t) => t.kompetensi)).toEqual(["A", "B", "C"]);
    expect(g.profil).toHaveLength(5);
    expect(() => validateModulGenInput(g)).not.toThrow();
  });
});
