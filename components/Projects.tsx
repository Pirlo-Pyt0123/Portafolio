import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { SiLaravel, SiNextdotjs, SiNestjs } from "react-icons/si";

const projects = [
  {
    name: "CineSAS",
    description:
      "Sistema de manejo de cartelera de cine y reserva de entradas. Permite gestionar funciones, salas, películas y la compra de tickets en tiempo real.",
    tags: [
      { label: "Laravel", icon: SiLaravel, color: "bg-[#FF2D20]/20 text-[#FF2D20] border border-[#FF2D20]/30" },
    ],
    gradient: "from-red-900/20 via-orange-900/10 to-transparent",
    glowColor: "group-hover:shadow-red-500/10",
    accent: "#FF2D20",
    emoji: "🎬",
  },
  {
    name: "RaquetaFrontón",
    description:
      "Sistema de gestión de campeonatos de frontón. Administración de torneos, jugadores, brackets y resultados en tiempo real.",
    tags: [
      { label: "Next.js", icon: SiNextdotjs, color: "bg-white/5 text-white border border-white/20" },
      { label: "NestJS",  icon: SiNestjs,    color: "bg-[#E0234E]/20 text-[#E0234E] border border-[#E0234E]/30" },
    ],
    gradient: "from-teal-900/20 via-cyan-900/10 to-transparent",
    glowColor: "group-hover:shadow-teal-500/10",
    accent: "#14b8a6",
    emoji: "🏸",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">
          Lo que he construido
        </p>
        <h2 className="section-title text-white">
          Mis <span className="gradient-text">Proyectos</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-lg mx-auto">
          Aplicaciones reales que resuelven problemas concretos
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.name}
            className={`group relative rounded-2xl overflow-hidden hover:-translate-y-1.5 transition-all duration-300 shadow-xl ${project.glowColor} hover:shadow-2xl`}
          >
            <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md border border-white/8 rounded-2xl" />
            <div className={`absolute top-0 left-0 right-0 h-48 bg-gradient-to-br ${project.gradient}`} />
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: `inset 0 0 60px ${project.accent}0a` }}
            />

            <div className="relative z-10">
              <div className="relative h-44 flex items-center justify-center">
                <span className="text-7xl select-none drop-shadow-lg">{project.emoji}</span>
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-400/50" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/50" />
                  <span className="w-3 h-3 rounded-full bg-green-400/50" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-300 transition-colors duration-200">
                  {project.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.label}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold backdrop-blur-sm ${tag.color}`}
                    >
                      <tag.icon className="text-sm" />
                      {tag.label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/20 backdrop-blur-sm rounded-xl px-4 py-2 hover:-translate-y-0.5"
                  >
                    <FaGithub className="text-base" />
                    Código
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-300 hover:text-teal-200 transition-all duration-200 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/20 hover:border-teal-500/40 backdrop-blur-sm rounded-xl px-4 py-2 hover:-translate-y-0.5"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
