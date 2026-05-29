"use client";
import { useEffect, useState, lazy, Suspense } from "react";

const CarScene = lazy(() => import("./CarScene"));

const roles = [
  "Desarrollador Full Stack",
  "Frontend Developer",
  "Backend Developer",
  "React & Next.js Dev",
];

export default function Hero() {
  const [roleIndex, setRoleIndex]   = useState(0);
  const [displayed, setDisplayed]   = useState("");
  const [typing, setTyping]         = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [scrollY, setScrollY]       = useState(0);

  useEffect(() => { setSceneReady(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    let t: ReturnType<typeof setTimeout>;
    if (typing) {
      if (displayed.length < current.length) {
        t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        t = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(t);
  }, [displayed, typing, roleIndex]);

  const parallaxY = scrollY * 0.45;
  const opacity   = Math.max(0, 1 - scrollY / 320);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0a0f0f] to-[#0a0f0d]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#14b8a6 1px,transparent 1px),linear-gradient(90deg,#14b8a6 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* 3D car */}
      <div
        className="absolute top-0 right-0 w-[52%] h-full z-0 pointer-events-none"
        style={{ transform: `translateY(${parallaxY}px)`, opacity, transition: "opacity 0.1s linear" }}
      >
        {sceneReady && (
          <Suspense fallback={null}>
            <CarScene />
          </Suspense>
        )}
      </div>

      {/* Fade izquierdo */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/75 to-transparent pointer-events-none" />

      {/* Contenido */}
      <div className="relative z-20 px-6 md:px-16 max-w-2xl">
      

        <h1
          className="text-6xl md:text-8xl font-black mb-4 leading-tight animate-fade-in-up"
          style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}
        >
          <span className="text-white">Hola, soy </span>
          <span className="gradient-text">Pirlo</span>
        </h1>

        <div
          className="text-2xl md:text-3xl font-semibold text-slate-400 mb-6 h-10 animate-fade-in-up"
          style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}
        >
          <span className="text-teal-400">{displayed}</span>
          <span className="inline-block w-0.5 h-7 bg-teal-400 ml-1 animate-pulse align-middle" />
        </div>

        <p
          className="text-slate-500 text-lg max-w-md mb-10 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.3s", opacity: 0, animationFillMode: "forwards" }}
        >
          Construyo aplicaciones web modernas, escalables y con gran experiencia de usuario.
          Apasionado por el código limpio y las soluciones elegantes.
        </p>

        <div
          className="flex flex-wrap gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
        >
          <a
            href="#proyectos"
            className="px-8 py-3 text-teal-300 hover:text-teal-200 font-semibold rounded-xl transition-all duration-200 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/25 hover:border-teal-500/50 backdrop-blur-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-500/15"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 text-slate-300 hover:text-white font-semibold rounded-xl transition-all duration-200 bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/20 backdrop-blur-sm hover:-translate-y-0.5"
          >
            Contactarme
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 z-20">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
