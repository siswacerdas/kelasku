import { describe, expect, it } from "vitest";
import { buildModulTemplate, readSheets, writeModulSheets } from "./excel";
import { lengkapModul } from "./fixture";
import { lintModul, normalizeModul, type ModulFields } from "./model";
import { modulToSheets, modulTemplateSheets, sheetsToModul } from "./template";

const resolve = (n: string) => (/ppkn|pancasila/i.test(n) ? "ppkn" : "");
const strip = (m: ModulFields) => { const { pintuMasuk, tpId, ...rest } = normalizeModul(m); void pintuMasuk; void tpId; return rest; };

describe("template modul (MOD-3: terbaca kembali)", () => {
  it("modul -> lembar -> modul menghasilkan isi yang sama", () => {
    const orig = lengkapModul();
    orig.subunit[1].aktivitas[0].interaktif = true; orig.subunit[1].aktivitas[0].padananCetak = "Tabel gunting-tempel";
    orig.subunit[1].aktivitas[0].kode = "1.2.A"; orig.subunit[1].aktivitas[0].durasi = 30;
    orig.subunit[1].aktivitas.push({ kode: "1.2.B", jenis: "berlatih", judul: "Evaluasi", durasi: 15, tujuan: "Berlatih", langkah: ["Satu", "Dua"], tugas: "Kerjakan", interaktif: false, padananCetak: "" });
    orig.subunit[1].formatif[0].tingkat = "lower"; orig.subunit[1].formatif[0].poin = 2; orig.subunit[1].formatif[1].tingkat = "higher";
    orig.subunit[1].formatif[2].jenis = "pgk"; orig.subunit[1].formatif[3].jenis = "label";
    orig.produk.rincian = [{ judul: "Gambaran Umum", isi: "Projek di akhir unit" }, { judul: "Strategi", isi: "Membuat rencana 1 minggu" }];
    orig.halamanGuru = { cp: "CP resmi", tp: [{ kode: "TP-01", teks: "Peserta didik dapat menjelaskan", asesmen: "Tes" }], materi: ["Mengenal", "Projek"] };
    orig.subunit[2].pakWujud = "catatan pak"; orig.glosarium = [{ istilah: "norma", arti: "aturan = hidup bersama" }];
    orig.asesmenAwal.soal[0].opsi = "a. satu\nb. dua\nc. tiga";
    const { modul, notes } = sheetsToModul(modulToSheets(orig, "PPKn"), resolve);
    expect(notes).toEqual([]);
    expect(strip(modul)).toEqual(strip(orig));
  });
  it("template kosong terbaca tanpa catatan galat dan tanpa subunit (baris contoh dilewati)", () => {
    const { modul, notes } = sheetsToModul(modulTemplateSheets(), resolve);
    expect(notes).toEqual([]);
    expect(modul.judul).toBe("");
    expect(modul.subunit.filter((s) => s.judul || s.pemantik.some(Boolean))).toHaveLength(0);
  });
  it("lewat berkas Excel sungguhan: template dan modul terisi terbaca kembali", async () => {
    const blank = sheetsToModul(await readSheets(await buildModulTemplate()), resolve);
    expect(blank.notes).toEqual([]);
    const { modul } = sheetsToModul(await readSheets(await writeModulSheets(modulToSheets(lengkapModul(), "PPKn"))), resolve);
    expect(strip(modul)).toEqual(strip(lengkapModul()));
  });
  it("hal yang tidak dikenali dilaporkan, bukan hilang diam-diam", () => {
    const s = modulToSheets(lengkapModul(), "Mapel Aneh");
    s.Isi.push(["ZZ9", "x", "nilai", ""]);
    s["Isi Subunit"].push(["2", "Misterius", "teks"]);
    s.Soal.push(["Bab 9", "Pilihan ganda", "soal nyasar", "", ""]);
    s.Soal.push(["Subunit 1", "Jenis ngawur", "soal jenis aneh", "", ""]);
    const { modul, notes } = sheetsToModul(s, resolve);
    for (const re of [/ZZ9/, /Mapel Aneh/, /Misterius/, /Bab 9/, /Jenis ngawur/]) expect(notes.some((n) => re.test(n))).toBe(true);
    expect(modul.mapelId).toBe("");
    expect(modul.subunit[0].formatif.at(-1)?.jenis).toBe("isian");
  });
  it("lembar yang hilang dilaporkan; baris dimensi kosong tidak menimbulkan catatan palsu", () => {
    const s = modulToSheets(lengkapModul(), "PPKn");
    s.Dimensi.push(["", ""]);
    expect(sheetsToModul(s, resolve).notes).toEqual([]);
    delete s.Dimensi;
    expect(sheetsToModul(s, resolve).notes.some((n) => /Dimensi/.test(n))).toBe(true);
  });
  it("urutan baris diacak dan label diubah selama kode dan nomor utuh", () => {
    const s = modulToSheets(lengkapModul(), "PPKn");
    s.Isi = [s.Isi[0], ...s.Isi.slice(1).reverse().map((r) => [r[0], "label lain", r[2], "x"])];
    s["Isi Subunit"] = [s["Isi Subunit"][0], ...s["Isi Subunit"].slice(1).reverse()];
    const { modul } = sheetsToModul(s, resolve);
    expect(modul.pengantar.produk).toBe(lengkapModul().pengantar.produk);
    expect(modul.subunit).toHaveLength(4);
    expect(modul.subunit[1].bacaan).toHaveLength(lengkapModul().subunit[1].bacaan.length);
  });
  it("hasil impor langsung dapat ditelaah (tidak dipercaya sebelum diperiksa)", () => {
    const { modul } = sheetsToModul(modulTemplateSheets(), resolve);
    expect(lintModul(modul).some((i) => i.code === "MOD-00")).toBe(true);
  });
});
