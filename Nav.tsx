const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#aprenderas", label: "Qué aprenderás" },
  { href: "#curso", label: "Curso" },
  { href: "#precios", label: "Precios" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Amazon Wholesale Mentorship
          <span className="text-gold"> · Daniel</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-soft transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#agendar"
          className="rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-gold-light"
        >
          Agendar asesoría
        </a>
      </div>
    </header>
  );
}
