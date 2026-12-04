// Dijalankan otomatis sebelum build fungsi: folder functions/ punya package.json sendiri, jadi
// dependensinya harus dipasang terpisah (npm --prefix functions install). Pesan jelas menggantikan puluhan galat TS2307.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const perlu = ["@anthropic-ai/sdk", "firebase-admin", "firebase-functions", "esbuild", "typescript"];
const hilang = perlu.filter((p) => !existsSync(join(dir, "node_modules", p, "package.json")));
if (hilang.length) {
  console.error(`\nDependensi fungsi belum terpasang: ${hilang.join(", ")}.\nJalankan dari folder proyek:\n  npm --prefix functions install\nlalu ulangi perintah Anda.\n`);
  process.exit(1);
}
