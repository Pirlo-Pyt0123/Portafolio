import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiVite, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiPython, SiFastapi, SiDjango,
  SiPostgresql, SiMysql, SiMongodb,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { RiShieldKeyholeLine } from "react-icons/ri";
import { MdDevices } from "react-icons/md";

type Skill = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  bg: string;
  text: string;
};

const frontend: Skill[] = [
  { label: "HTML5",             icon: SiHtml5,       bg: "#e34f26", text: "#fff" },
  { label: "CSS3",              icon: SiCss,         bg: "#1572b6", text: "#fff" },
  { label: "JavaScript",        icon: SiJavascript,  bg: "#f7df1e", text: "#000" },
  { label: "TypeScript",        icon: SiTypescript,  bg: "#3178c6", text: "#fff" },
  { label: "React",             icon: SiReact,       bg: "#20232a", text: "#61dafb" },
  { label: "Next.js",           icon: SiNextdotjs,   bg: "#000000", text: "#fff" },
  { label: "Vite",              icon: SiVite,        bg: "#646cff", text: "#fff" },
  { label: "Tailwind CSS",      icon: SiTailwindcss, bg: "#06b6d4", text: "#fff" },
  { label: "Bootstrap",         icon: SiBootstrap,   bg: "#7952b3", text: "#fff" },
  { label: "Responsive Design", icon: MdDevices,     bg: "#0ea5e9", text: "#fff" },
];

const backend: Skill[] = [
  { label: "Node.js",    icon: SiNodedotjs,         bg: "#339933", text: "#fff" },
  { label: "Python",     icon: SiPython,            bg: "#3776ab", text: "#fff" },
  { label: "FastAPI",    icon: SiFastapi,           bg: "#009688", text: "#fff" },
  { label: "Django",     icon: SiDjango,            bg: "#0c4b33", text: "#44b78b" },
  { label: "REST API",   icon: TbApi,               bg: "#ff6c37", text: "#fff" },
  { label: "JWT",        icon: RiShieldKeyholeLine, bg: "#1a1a2e", text: "#fff" },
  { label: "PostgreSQL", icon: SiPostgresql,        bg: "#336791", text: "#fff" },
  { label: "MySQL",      icon: SiMysql,             bg: "#e48e00", text: "#fff" },
  { label: "MongoDB",    icon: SiMongodb,           bg: "#47a248", text: "#fff" },
];

function SkillBadge({ skill }: { skill: Skill }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm uppercase tracking-wide cursor-default hover:scale-105 transition-transform duration-200 select-none"
      style={{ backgroundColor: skill.bg, color: skill.text }}
    >
      <skill.icon className="text-lg flex-shrink-0" />
      {skill.label}
    </div>
  );
}

function SkillCategory({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <div className="relative rounded-2xl overflow-hidden">
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md border border-white/8 rounded-2xl" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
      <div className="relative z-10 p-8">
        <h3 className="text-xl font-bold text-white text-center mb-6 tracking-wide">
          {title}
        </h3>
        <div className="h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent mb-6" />
        <div className="flex flex-wrap gap-3 justify-center">
          {skills.map((s) => (
            <SkillBadge key={s.label} skill={s} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0d0d15]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Mi stack tecnológico
          </p>
          <h2 className="section-title text-white">
            Mis <span className="gradient-text">Habilidades</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-lg mx-auto">
            Tecnologías con las que trabajo día a día
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory title="Frontend" skills={frontend} />
          <SkillCategory title="Backend"  skills={backend}  />
        </div>
      </div>
    </section>
  );
}
