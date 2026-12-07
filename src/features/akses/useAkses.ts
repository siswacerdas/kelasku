import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { subscribeOwnAccess } from "../ai-access/api";
import { punyaFitur, type AccessLike, type AksesFitur } from "../ai-access/policy";

/**
 * Akses Premium akun yang sedang masuk, untuk TAMPILAN (menandai fitur terbuka atau belum). Admin dianggap punya semua fitur;
 * akun lain mengikuti dokumen aiAccess/{uid}. Penegakan sebenarnya tetap di server (fungsi dan rules), bukan di sini.
 */
export function useAkses() {
  const { user, isAdmin } = useAuth();
  const [doc, setDoc] = useState<AccessLike | undefined>(undefined);
  useEffect(() => {
    if (!user?.uid) return;
    return subscribeOwnAccess(user.uid, setDoc, () => setDoc(null));
  }, [user?.uid]);
  return { memuat: doc === undefined && !isAdmin, punya: (f: AksesFitur) => isAdmin || punyaFitur(doc, f) };
}
