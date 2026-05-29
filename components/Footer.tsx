export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center">
      <p className="text-slate-600 text-sm">
        Diseñado y construido por{" "}
        <span className="gradient-text font-semibold">Pirlo</span>
        {" · "}
        {new Date().getFullYear()}
      </p>
    </footer>
  );
}
