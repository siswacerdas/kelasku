import type { FormatModul, ModulFields } from "../modul/model";
import type { Bantuan, Bobot, JenisAlt, Media, Skala } from "../scaffold/model";
import type { Issue } from "../tp/model";
import type { GenInput, Usage } from "../rpm-ai/types";

/** Satu tangga scaffolding yang menjadi satu subunit modul (hanya bagian yang relevan untuk teks siswa). */
export type ModulTangga = { kompetensi: string; materi: string; mengapa: string; tandaBerhasil: string; bobot: Bobot; bantuan: Bantuan; skala: Skala; media: Media };

/** Masukan pembuat modul siswa dengan AI (khusus admin). Jumlah subunit = jumlah tangga. */
export type ModulGenInput = {
  meta: { mapelId: string; mapelNama: string; grade: number; semester: 0 | 1 | 2; judulUnit: string; format: FormatModul; islami: boolean };
  tp: { kko: string; objek: string; konten: string; bukti: string; caraAsesmen: string; tidakDipakai: string };
  cp: string;
  /** Elemen PAK; kosong berarti catatan PAK dibuang oleh penjaga kebijakan. */
  elemenPak: string;
  profil: GenInput["profil"];
  alternatif: { nama: string; jenis: JenisAlt; rasional: string };
  tangga: ModulTangga[];
  /** Dasar dari dokumen scaffold (analisis, diagnostik, pertemuan inti, rangsangan, objek pengamatan). */
  scaffold: Record<string, unknown>;
  arahan: string;
};

export type ModulGenResult = { modul: ModulFields; issues: Issue[]; repaired: boolean; usage: Usage };
