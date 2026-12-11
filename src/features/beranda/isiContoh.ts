import { addClass, addStudents } from "../kelas/api";
import { saveTp } from "../tp/api";
import { CONTOH_KELAS, CONTOH_SISWA, CONTOH_TAHUN, CONTOH_TP } from "./contoh";

/** Membuat data contoh lewat jalur penyimpanan yang sama dengan data biasa. Kelas dibuat lebih dulu; bila gagal di tengah, yang sudah jadi tetap dapat dihapus manual. */
export async function isiDataContoh(ws: string): Promise<void> {
  const classId = await addClass(ws, { ...CONTOH_KELAS, yearLabel: CONTOH_TAHUN() });
  await addStudents(ws, classId, CONTOH_SISWA);
  await saveTp(ws, null, CONTOH_TP, "siap");
}
