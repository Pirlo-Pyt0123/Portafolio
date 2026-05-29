"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "Inicio",    href: "#hero"      },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Skills",    href: "#skills"    },
  { label: "Contacto",  href: "#contacto"  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-center pt-4 px-4">
      <div
        className={`flex items-center gap-1 px-2 py-2 rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/30"
            : "bg-white/[0.03] backdrop-blur-md border border-white/5"
        }`}
      >
        <span className="px-4 py-1.5 text-sm font-bold gradient-text tracking-wide mr-1 select-none">
          &lt;Pirlo /&gt;
        </span>

        <div className="w-px h-5 bg-white/10 mx-1" />

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setActive(l.href)}
                className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active === l.href
                    ? "bg-teal-500/15 text-teal-300 border border-teal-500/30 shadow-inner shadow-teal-500/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-slate-400 transition-all origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-slate-400 transition-all ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-slate-400 transition-all origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-[4.5rem] left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-2 flex flex-col gap-1 min-w-[180px]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => { setActive(l.href); setMenuOpen(false); }}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
