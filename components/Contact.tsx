import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

const links = [
  {
    label: "LinkedIn",
    description: "Conectemos profesionalmente",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/tu-usuario",
    color: "from-blue-600 to-blue-700",
    hoverBorder: "hover:border-blue-500/50",
    iconColor: "text-blue-400",
  },
  {
    label: "GitHub",
    description: "Mira mi código y proyectos",
    icon: FaGithub,
    href: "https://github.com/tu-usuario",
    color: "from-gray-700 to-gray-800",
    hoverBorder: "hover:border-white/30",
    iconColor: "text-white",
  },
];

export default function Contact() {
  return (
    <section id="contacto" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">
          Hablemos
        </p>
        <h2 className="section-title text-white">
          <span className="gradient-text">Contacto</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-lg mx-auto">
          ¿Tienes un proyecto en mente o quieres trabajar juntos? No dudes en escribirme.
        </p>
      </div>

      <div className="flex flex-wrap gap-6 justify-center mb-12">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group glass-card ${link.hoverBorder} rounded-2xl p-8 flex flex-col items-center gap-4 w-64 hover:-translate-y-1 transition-all duration-300`}
          >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${link.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}>
              <link.icon className={`text-3xl ${link.iconColor}`} />
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-lg">{link.label}</p>
              <p className="text-slate-500 text-sm">{link.description}</p>
            </div>
            <span className="text-teal-400 text-sm font-medium group-hover:underline">
              Visitar →
            </span>
          </a>
        ))}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center gap-2 text-slate-500 text-sm">
          <HiMail className="text-lg text-teal-400" />
          O escríbeme directamente a{" "}
          <a href="mailto:elmerve77@gmail.com" className="text-teal-400 hover:text-teal-300 underline transition-colors">
            elmerve77@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
