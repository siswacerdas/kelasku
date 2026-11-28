import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { acuanPeredaranDarah } from "./acuan";
import { readSheets, writeModulSheets } from "./excel";
import ModulPreview from "./ModulPreview";
import { lintModul, normalizeModul, type ModulFields } from "./model";
import { modulToSheets, sheetsToModul } from "./template";

const summary = (m: ModulFields) => {
  const out: Record<string, number> = {};
  for (const i of lintModul(m, { islami: true })) out[`${i.level}:${i.code}`] = (out[`${i.level}:${i.code}`] ?? 0) + 1;
  return out;
};
const strip = (m: ModulFields) => { const { pintuMasuk, tpId, ...rest } = normalizeModul(m); void pintuMasuk; void tpId; return rest; };

describe("MODUL ACUAN 'Aku Anak Sehat' (MOD-4: audit terhadap Buku Saku Modul v5)", () => {
  /**
   * Modul ini diserahkan pemilik produk sebagai "contoh output modul yang ideal", tetapi menyimpang dari aturan Buku Saku v5
   * yang tertulis. Temuan di bawah DIKUNCI agar setiap perubahan aturan terlihat dampaknya pada modul ideal.
   * Uraian dan keputusan yang diminta ada di docs/ACUAN-MODUL.md. Ubah angka ini hanya bersama keputusan pemilik produk.
   */
  it("temuan yang diketahui (dikunci)", () => {
    expect(summary(acuanPeredaranDarah())).toEqual({
      "error:MOD-00": 1, // tidak ada refleksi akhir unit
      "error:MOD-01": 1, // frasa "Modul ajar" di pengantar siswa
      "error:MOD-03": 1, // produk (Projek) tidak diumumkan di pengantar
      "warn:MOD-03": 1, // Projek dikerjakan di akhir, tidak bertahap sejak subunit tengah
      "warn:MOD-04": 3, // soal definisi terbuka, tanpa kunci (edisi siswa), motivasi tanpa frasa "tidak dinilai"
      "warn:MOD-05": 1, // subunit pertama paling panjang
      "warn:MOD-06": 1, // pemantik subunit 2 berupa perintah, bukan pertanyaan
      "error:MOD-07": 11, // komposisi latihan: PG berlebih, tanpa uraian/penerapan, set tingkat berjumlah <3
      "warn:MOD-08": 4, // refleksi 4-6 butir per subunit (aturan: 2-3)
      "warn:MOD-10": 1, // dimensi profil lulusan tidak dinyatakan
      "warn:MOD-F": 1, // jumlah paragraf dan panjang kalimat per paragraf
    });
  });
  it("yang TIDAK dilanggar modul ideal: jumlah subunit, variasi aktivitas, interaktif, PAK, nilai Islami", () => {
    const s = summary(acuanPeredaranDarah());
    for (const k of Object.keys(s)) expect(k).not.toMatch(/MOD-(02|09|11|12|13|14)/);
  });
  it("istilah guru hanya ditemukan di pengantar siswa; halaman informasi guru tidak diperiksa", () => {
    const hit = lintModul(acuanPeredaranDarah()).find((i) => i.code === "MOD-01")!;
    expect(hit.message).toMatch(/Modul ajar/i);
    expect(hit.message).not.toMatch(/Capaian Pembelajaran|Tujuan Pembelajaran|TP/);
  });
});

describe("modul acuan nyata melewati template Excel dan pratinjau", () => {
  it("modul -> lembar -> berkas Excel -> modul menghasilkan isi yang sama (aktivitas jamak, tingkat, poin, Projek, halaman guru)", async () => {
    const orig = acuanPeredaranDarah();
    const { modul, notes } = sheetsToModul(await readSheets(await writeModulSheets(modulToSheets(orig, "IPAS"))), (n) => (/ipas/i.test(n) ? "ipas" : ""));
    expect(notes).toEqual([]);
    expect(strip(modul)).toEqual(strip(orig));
  });
  it("pratinjau memuat halaman guru, aktivitas berkode berdurasi, tingkat diferensiasi, poin, dan halaman Projek", () => {
    const html = renderToStaticMarkup(createElement(ModulPreview, { m: acuanPeredaranDarah(), mapelNama: "IPAS", sekolah: "SD Muhammadiyah 01 Kukusan", showKunci: false, onToggleKunci: () => {}, onBack: () => {} }));
    for (const t of ["Halaman informasi untuk guru dan pengawas", "TP-IPAS-01", "Aktivitas 1.1.A - Mengenal Penderita Sakit Jantung", "30 menit", "Pembelajaran Berdiferensiasi: Lower Ability", "Higher Ability", "Middle Ability", "4 poin", "Gambaran Umum", "Skor / Paraf Guru"]) expect(html).toContain(t);
  });
});
