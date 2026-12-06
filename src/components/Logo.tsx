/** Penanda Kelasku: pembatas buku bertanda jahitan, diikuti nama. `terang` untuk latar gelap (ink), `gelap` untuk latar terang. */
export default function Logo({ tone = "terang", className = "" }: { tone?: "terang" | "gelap"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-extrabold ${tone === "terang" ? "text-chalk" : "text-ink"} ${className}`}>
      <svg width="14" height="22" viewBox="0 0 14 22" aria-hidden="true" className={tone === "terang" ? "text-chalk" : "text-ink"}>
        <path d="M0 0h14v22l-7-5-7 5z" fill="currentColor" />
        <path d="M7 3v9" stroke={tone === "terang" ? "#14302B" : "#E8B730"} strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      Kelasku
    </span>
  );
}
