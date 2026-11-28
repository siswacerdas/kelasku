/**
 * Pemetaan modul <-> lembar kerja (template Excel). Murni dan teruji (MOD-3: template yang diunduh harus terbaca kembali).
 * Isian tunggal dikenali dari KODE (kolom A lembar "Isi"); subunit dari nomor; daftar panjang satu baris per butir.
 */
import {
  SOAL_LABEL, TINGKAT_LABEL, emptyAktivitas, emptyModul, emptySoal, emptySubunit, normalizeModul,
  type AktivitasJenis, type FormatModul, type ModulFields, type Soal, type SoalJenis, type Subunit, type Tingkat,
} from "./model";

export type Sheets = Record<string, string[][]>;
export const SHEET = { isi: "Isi", dimensi: "Dimensi", subunit: "Subunit", aktivitas: "Aktivitas", daftar: "Isi Subunit", soal: "Soal" } as const;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const t = (v: unknown) => (v == null ? "" : String(v));
const parseNum = (s: string) => { const m = s.match(/\d+/); return m ? Number(m[0]) : 0; };
const isContoh = (s: string) => /^\(contoh\)/i.test(s.trim());
const find = (sheets: Sheets, name: string) => sheets[Object.keys(sheets).find((k) => norm(k) === norm(name)) ?? ""];

type Scalar = { code: string; label: string; section: string };
const SCALARS: [Scalar, (m: ModulFields) => string, (m: ModulFields, v: string) => void][] = [
  [{ code: "M1", label: "Judul unit (untuk siswa)", section: "Identitas" }, (m) => m.judul, (m, v) => { m.judul = v; }],
  [{ code: "M3", label: "Kelas (1 sampai 6)", section: "Identitas" }, (m) => (m.grade ? String(m.grade) : ""), (m, v) => { m.grade = parseNum(v); }],
  [{ code: "M4", label: "Semester (1 atau 2)", section: "Identitas" }, (m) => (m.semester ? String(m.semester) : ""), (m, v) => { const n = parseNum(v); m.semester = n === 1 || n === 2 ? n : 0; }],
  [{ code: "M5", label: "Format (cetak, digital, atau keduanya)", section: "Identitas" }, (m) => m.format, (m, v) => { m.format = /keduanya/i.test(v) ? "keduanya" : /digital/i.test(v) ? "digital" : "cetak"; }],
  [{ code: "M6", label: "Jumlah tangga scaffolding yang dirujuk (0 bila tidak ditautkan)", section: "Identitas" }, (m) => String(m.jumlahTangga), (m, v) => { m.jumlahTangga = parseNum(v); }],
  [{ code: "M7", label: "Elemen PAK (catatan guru; kosongkan bila tidak ada)", section: "Identitas" }, (m) => m.elemenPak, (m, v) => { m.elemenPak = v; }],
  [{ code: "HG1", label: "Capaian Pembelajaran untuk halaman informasi guru (bukan teks siswa)", section: "Halaman guru" }, (m) => m.halamanGuru.cp, (m, v) => { m.halamanGuru.cp = v; }],
  [{ code: "P1", label: "Salam dan sapaan hangat", section: "Pengantar" }, (m) => m.pengantar.salam, (m, v) => { m.pengantar.salam = v; }],
  [{ code: "P2", label: "Unit ini membahas apa", section: "Pengantar" }, (m) => m.pengantar.tentang, (m, v) => { m.pengantar.tentang = v; }],
  [{ code: "P3", label: "Mengapa topik ini penting", section: "Pengantar" }, (m) => m.pengantar.mengapa, (m, v) => { m.pengantar.mengapa = v; }],
  [{ code: "P4", label: "Cara menggunakan modul", section: "Pengantar" }, (m) => m.pengantar.caraPakai, (m, v) => { m.pengantar.caraPakai = v; }],
  [{ code: "P5", label: "Tujuan unit dalam bahasa siswa", section: "Pengantar" }, (m) => m.pengantar.tujuan, (m, v) => { m.pengantar.tujuan = v; }],
  [{ code: "P6", label: "Produk Belajar yang diumumkan", section: "Pengantar" }, (m) => m.pengantar.produk, (m, v) => { m.pengantar.produk = v; }],
  [{ code: "AW", label: "Paragraf motivasi penutup asesmen awal", section: "Asesmen awal" }, (m) => m.asesmenAwal.motivasi, (m, v) => { m.asesmenAwal.motivasi = v; }],
  [{ code: "PR1", label: "Jenis produk belajar", section: "Produk belajar" }, (m) => m.produk.jenis, (m, v) => { m.produk.jenis = v; }],
  [{ code: "PR2", label: "Deskripsi karya untuk siswa", section: "Produk belajar" }, (m) => m.produk.deskripsi, (m, v) => { m.produk.deskripsi = v; }],
  [{ code: "PR3", label: "Mulai dikerjakan di subunit ke-", section: "Produk belajar" }, (m) => String(m.produk.mulaiSubunit), (m, v) => { m.produk.mulaiSubunit = parseNum(v); }],
];

const JENIS_BY_NAME = new Map<string, SoalJenis>();
(Object.keys(SOAL_LABEL) as SoalJenis[]).forEach((k) => { JENIS_BY_NAME.set(norm(k), k); JENIS_BY_NAME.set(norm(SOAL_LABEL[k]), k); });
const jenisOf = (s: string): SoalJenis | null => JENIS_BY_NAME.get(norm(s)) ?? null;
const AKTIVITAS: AktivitasJenis[] = ["membaca", "menulis", "mengamati", "menyimak", "berdiskusi", "mencari-tahu", "berlatih", "berhitung", "berkarya"];
const aktivitasOf = (s: string) => AKTIVITAS.find((a) => norm(a) === norm(s));
const tingkatOf = (s: string): Tingkat => (["lower", "middle", "higher"] as const).find((k) => norm(s).startsWith(k)) ?? "";

export function modulToSheets(m: ModulFields, mapelNama: string, opts: { contoh?: boolean } = {}): Sheets {
  const isi: string[][] = [["Kode", "Bagian", "Isi", "Petunjuk"]];
  isi.push(["M2", "Identitas", mapelNama, "Nama mata pelajaran, mis. IPAS"]);
  for (const [sc, get] of SCALARS) isi.push([sc.code, sc.section, get(m), sc.label]);

  const dimensi: string[][] = [["Dimensi Profil Lulusan (2 sampai 4)", "Wujud sebagai tugas atau aktivitas konkret"]];
  m.dimensiFokus.filter((d) => d.nama.trim() || d.wujud.trim()).forEach((d) => dimensi.push([d.nama, d.wujud]));

  const sub: string[][] = [["No", "Judul subunit", "Orientasi", "Kalimat jembatan", "Tugas rumah", "Catatan PAK (guru)"]];
  const akt: string[][] = [["Subunit (nomor)", "Kode aktivitas (mis. 1.1.A)", "Jenis (membaca/menulis/mengamati/menyimak/berdiskusi/mencari-tahu/berlatih/berhitung/berkarya)", "Judul aktivitas", "Durasi (menit)", "Tujuan aktivitas", "Langkah (satu per baris dalam sel)", "Tugas aktivitas", "Interaktif digital (ya/tidak)", "Padanan cetak"]];
  const daftar: string[][] = [["Subunit (nomor, atau unit)", "Jenis (Pemantik/Bacaan/Refleksi/Islami; unit: Refleksi akhir/Glosarium/Projek/TP/Materi)", "Isi"]];
  const soal: string[][] = [["Bagian (Asesmen awal, Subunit N, atau Asesmen akhir)", "Jenis soal", "Teks soal", "Pilihan (satu per baris)", "Kunci atau pedoman jawaban (guru)", "Tingkat (lower/middle/higher; kosong = semua siswa)", "Poin"]];
  const addSoal = (bagian: string, list: Soal[]) => list.filter((x) => x.teks.trim()).forEach((x) => soal.push([bagian, SOAL_LABEL[x.jenis], x.teks, x.opsi, x.kunci, x.tingkat ? TINGKAT_LABEL[x.tingkat] : "", x.poin ? String(x.poin) : ""]));

  addSoal("Asesmen awal", m.asesmenAwal.soal);
  m.subunit.forEach((s, i) => {
    const n = String(i + 1);
    sub.push([n, s.judul, s.orientasi, s.jembatan, s.tugasRumah, s.pakWujud]);
    s.aktivitas.filter((a) => a.judul.trim() || a.tujuan.trim() || a.langkah.some((x) => x.trim()) || a.tugas.trim())
      .forEach((a) => akt.push([n, a.kode, a.jenis, a.judul, a.durasi ? String(a.durasi) : "", a.tujuan, a.langkah.filter((x) => x.trim()).join("\n"), a.tugas, a.interaktif ? "ya" : "", a.padananCetak]));
    s.pemantik.filter((x) => x.trim()).forEach((x) => daftar.push([n, "Pemantik", x]));
    s.bacaan.filter((x) => x.trim()).forEach((x) => daftar.push([n, "Bacaan", x]));
    s.refleksi.filter((x) => x.trim()).forEach((x) => daftar.push([n, "Refleksi", x]));
    s.nilaiIslami.filter((x) => x.trim()).forEach((x) => daftar.push([n, "Islami", x]));
    addSoal(`Subunit ${n}`, s.formatif);
  });
  m.refleksiAkhir.filter((x) => x.trim()).forEach((x) => daftar.push(["unit", "Refleksi akhir", x]));
  m.glosarium.filter((g) => g.istilah.trim()).forEach((g) => daftar.push(["unit", "Glosarium", `${g.istilah} = ${g.arti}`]));
  m.produk.rincian.filter((r) => r.judul.trim() || r.isi.trim()).forEach((r) => daftar.push(["unit", "Projek", `${r.judul} = ${r.isi}`]));
  m.halamanGuru.tp.filter((x) => x.teks.trim()).forEach((x) => daftar.push(["unit", "TP", `${x.kode} | ${x.teks} | ${x.asesmen}`]));
  m.halamanGuru.materi.filter((x) => x.trim()).forEach((x) => daftar.push(["unit", "Materi", x]));
  addSoal("Asesmen akhir", m.asesmenAkhir);

  if (opts.contoh) {
    sub.push(["(contoh)", "Mengenal aturan di sekitar kita", "Di bagian ini kamu akan belajar ...", "", "", ""]);
    akt.push(["(contoh)", "1.1.A", "mengamati", "Yuk, Mengamati", "15", "Kamu akan ...", "Langkah satu\nLangkah dua", "Tulis hasilmu", "", ""]);
    daftar.push(["(contoh)", "Pemantik", "(contoh) Pernahkah kamu melihat ...?"]);
    soal.push(["(contoh)", SOAL_LABEL.pg, "(contoh) Aturan dibuat untuk ...", "a. ...\nb. ...", "b", "", "1"]);
  }
  return { [SHEET.isi]: isi, [SHEET.dimensi]: dimensi, [SHEET.subunit]: sub, [SHEET.aktivitas]: akt, [SHEET.daftar]: daftar, [SHEET.soal]: soal };
}
export const modulTemplateSheets = (): Sheets => {
  const m = emptyModul();
  m.dimensiFokus = [];
  m.subunit = []; m.refleksiAkhir = []; m.asesmenAwal.soal = []; m.asesmenAkhir = []; m.produk.mulaiSubunit = 2;
  return modulToSheets(m, "", { contoh: true });
};

const blankSub = (): Subunit => ({ ...emptySubunit(), pemantik: [], bacaan: [], refleksi: [], nilaiIslami: [], aktivitas: [], formatif: [] });

/** Membaca lembar kerja menjadi modul. Catatan berisi hal yang tidak dikenali atau diabaikan (tidak ada yang hilang diam-diam). */
export function sheetsToModul(sheets: Sheets, resolveMapel: (name: string) => string): { modul: ModulFields; notes: string[] } {
  const notes: string[] = [];
  const m = emptyModul();
  m.subunit = []; m.refleksiAkhir = []; m.asesmenAwal.soal = []; m.asesmenAkhir = []; m.dimensiFokus = [];

  const isi = find(sheets, SHEET.isi);
  if (!isi) notes.push('Lembar "Isi" tidak ditemukan; isian tunggal tidak terbaca.');
  else {
    const byCode = new Map(SCALARS.map(([sc, , set]) => [sc.code.toUpperCase(), set]));
    for (const row of isi.slice(1)) {
      const code = t(row[0]).trim().toUpperCase();
      if (!code) continue;
      const v = t(row[2]).trim();
      if (code === "M2") { if (v) { m.mapelId = resolveMapel(v); if (!m.mapelId) notes.push(`Mata pelajaran "${v}" tidak dikenali; pilih manual.`); } continue; }
      const set = byCode.get(code);
      if (!set) notes.push(`Kode "${code}" tidak dikenali dan diabaikan.`); else set(m, v);
    }
  }

  const dim = find(sheets, SHEET.dimensi);
  if (!dim) notes.push('Lembar "Dimensi" tidak ditemukan.');
  else for (const row of dim.slice(1)) if (t(row[0]).trim() || t(row[1]).trim()) m.dimensiFokus.push({ nama: t(row[0]).trim(), wujud: t(row[1]).trim() });

  const subs = new Map<number, Subunit>();
  const ensure = (n: number) => { if (!subs.has(n)) subs.set(n, blankSub()); return subs.get(n)!; };

  const subRows = find(sheets, SHEET.subunit);
  if (!subRows) notes.push('Lembar "Subunit" tidak ditemukan.');
  else for (const row of subRows.slice(1)) {
    if (isContoh(t(row[0])) || isContoh(t(row[1]))) continue;
    const n = parseNum(t(row[0]));
    if (!n) { if (row.some((c) => t(c).trim())) notes.push(`Baris subunit tanpa nomor diabaikan: "${t(row[1]).slice(0, 30)}".`); continue; }
    const s = ensure(n);
    s.judul = t(row[1]).trim(); s.orientasi = t(row[2]).trim(); s.jembatan = t(row[3]).trim(); s.tugasRumah = t(row[4]).trim(); s.pakWujud = t(row[5]).trim();
  }

  const aktRows = find(sheets, SHEET.aktivitas);
  if (!aktRows) notes.push('Lembar "Aktivitas" tidak ditemukan.');
  else for (const row of aktRows.slice(1)) {
    if (isContoh(t(row[0])) || isContoh(t(row[3]))) continue;
    if (!row.some((c) => t(c).trim())) continue;
    const n = parseNum(t(row[0]));
    if (!n) { notes.push(`Baris aktivitas tanpa nomor subunit diabaikan: "${t(row[3]).slice(0, 30)}".`); continue; }
    const jenisRaw = t(row[2]).trim();
    const jenis = aktivitasOf(jenisRaw);
    if (jenisRaw && !jenis) notes.push(`Aktivitas "${t(row[3]).slice(0, 30)}": jenis "${jenisRaw}" tidak dikenali.`);
    ensure(n).aktivitas.push({
      ...emptyAktivitas(), kode: t(row[1]).trim(), jenis: jenis ?? "", judul: t(row[3]).trim(), durasi: parseNum(t(row[4])), tujuan: t(row[5]).trim(),
      langkah: t(row[6]).split("\n").map((x) => x.trim()).filter(Boolean), tugas: t(row[7]).trim(), interaktif: /^(ya|y|true|1)$/i.test(t(row[8]).trim()), padananCetak: t(row[9]).trim(),
    });
  }

  const daftar = find(sheets, SHEET.daftar);
  if (daftar) for (const row of daftar.slice(1)) {
    const who = t(row[0]).trim(), jenis = norm(t(row[1])), v = t(row[2]).trim();
    if (!who && !v) continue;
    if (isContoh(who) || isContoh(v)) continue;
    if (norm(who) === "unit") {
      const [a, ...b] = v.split("=");
      if (jenis === "refleksiakhir") m.refleksiAkhir.push(v);
      else if (jenis === "glosarium") m.glosarium.push({ istilah: a.trim(), arti: b.join("=").trim() });
      else if (jenis === "projek") m.produk.rincian.push({ judul: a.trim(), isi: b.join("=").trim() });
      else if (jenis === "tp") { const [kode, teks, ...asesmen] = v.split("|"); m.halamanGuru.tp.push({ kode: (kode ?? "").trim(), teks: (teks ?? "").trim(), asesmen: asesmen.join("|").trim() }); }
      else if (jenis === "materi") m.halamanGuru.materi.push(v);
      else notes.push(`Baris unit dengan jenis "${t(row[1])}" diabaikan.`);
      continue;
    }
    if (!parseNum(who)) { notes.push(`Baris daftar tanpa nomor subunit diabaikan: "${v.slice(0, 30)}".`); continue; }
    const s = ensure(parseNum(who));
    if (jenis === "pemantik") s.pemantik.push(v); else if (jenis === "bacaan") s.bacaan.push(v);
    else if (jenis === "refleksi") s.refleksi.push(v); else if (jenis === "islami") s.nilaiIslami.push(v);
    else notes.push(`Baris daftar dengan jenis "${t(row[1])}" diabaikan.`);
  }

  const soalRows = find(sheets, SHEET.soal);
  if (soalRows) for (const row of soalRows.slice(1)) {
    const bagian = t(row[0]).trim(), teks = t(row[2]).trim();
    if (!bagian && !teks) continue;
    if (isContoh(bagian) || isContoh(teks)) continue;
    let jenis = jenisOf(t(row[1]));
    if (!jenis) { notes.push(`Soal "${teks.slice(0, 30)}": jenis "${t(row[1])}" tidak dikenali; dianggap isian singkat.`); jenis = "isian"; }
    const soal: Soal = { ...emptySoal(jenis), teks, opsi: t(row[3]).trim(), kunci: t(row[4]).trim(), tingkat: tingkatOf(t(row[5])), poin: parseNum(t(row[6])) };
    const nb = norm(bagian);
    if (nb === "asesmenawal") m.asesmenAwal.soal.push(soal);
    else if (nb === "asesmenakhir") m.asesmenAkhir.push(soal);
    else if (nb.startsWith("subunit") && parseNum(bagian)) ensure(parseNum(bagian)).formatif.push(soal);
    else notes.push(`Soal pada bagian "${bagian}" diabaikan: gunakan Asesmen awal, Subunit N, atau Asesmen akhir.`);
  }

  m.subunit = [...subs.keys()].sort((a, b) => a - b).map((k) => subs.get(k)!);
  return { modul: normalizeModul(m), notes };
}

export type { FormatModul };
