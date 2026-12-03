import { motion } from "motion/react";
import {
  SiSpring,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiMongodb,
  SiVite,
  SiMui,
  SiTailwindcss,
  SiDocker,
  SiApachekafka,
  SiReact,
  SiGithub,
  SiPostman,
  SiSwagger,
  SiJsonwebtokens,
  SiExpress,
  SiGitlab,
  SiNestjs,
  SiAntdesign,
  SiMinio,
  SiCloudinary,
  SiKeycloak,
  SiDart, SiFlutter
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa6";
import { BiLogoTypescript } from "react-icons/bi";
import { FaJava, FaAngular } from "react-icons/fa";
import { GrOracle } from "react-icons/gr";

import { useTheme } from "../context/ThemeContext";
import SkillsSphere from "./canvas/SkillsSphere";
import HeadingSection from "./common/HeadingSection";

const Skills = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const skillCategories = [
    {
      title: "Programming Language",
      skills: [
        { name: "Java", icon: <FaJava />, iconColor: "text-orange-500" },
        {
          name: "TypeScript",
          icon: <BiLogoTypescript />,
          iconColor: isDark ? "text-cyan-400" : "text-blue-500",
        },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Spring", icon: <SiSpring />, iconColor: "text-green-500" },
        {
          name: "Spring Boot",
          icon: <SiSpringboot />,
          iconColor: "text-green-500",
        },
        { name: "Node.js", icon: <FaNodeJs />, iconColor: "text-green-600" },
        { name: "Express", icon: <SiExpress />, iconColor: "text-slate-500" },
        { name: "NestJS", icon: <SiNestjs />, iconColor: "text-red-500" },
      ],
    },
    {
      title: "Mobile",
      skills: [
        { name: "Dart", icon: <SiDart />, iconColor: "text-blue-500" },
        { name: "Flutter", icon: <SiFlutter />, iconColor: "text-cyan-500" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <SiReact />, iconColor: "text-cyan-400" },
        { name: "Angular", icon: <FaAngular />, iconColor: "text-red-600" },
        {
          name: "Vite",
          icon: <SiVite />,
          iconColor: isDark ? "text-yellow-400" : "text-purple-500",
        },
        {
          name: "Tailwindcss",
          icon: <SiTailwindcss />,
          iconColor: "text-cyan-500",
        },
        { name: "Material UI", icon: <SiMui />, iconColor: "text-blue-600" },
        {
          name: "Ant Design",
          icon: <SiAntdesign />,
          iconColor: "text-blue-600",
        },
      ],
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: <SiMysql />, iconColor: "text-orange-400" },
        { name: "MongoDB", icon: <SiMongodb />, iconColor: "text-green-500" },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql />,
          iconColor: "text-blue-400",
        },
        { name: "Oracle", icon: <GrOracle />, iconColor: "text-red-400" },
        { name: "Redis", icon: <SiRedis />, iconColor: "text-red-500" },
      ],
    },
    {
      title: "Message Broker",
      skills: [
        {
          name: "Kafka",
          icon: <SiApachekafka />,
          iconColor: isDark ? "text-gray-300" : "text-gray-700",
        },
      ],
    },
    {
      title: "Authentication & Authorization",
      skills: [
        { name: "Keycloak", icon: <SiKeycloak />, iconColor: "text-blue-700" },
        { name: "JWT", icon: <SiJsonwebtokens />, iconColor: "text-red-400" },
      ],
    },
    {
      title: "DevOps",
      skills: [
        { name: "Docker", icon: <SiDocker />, iconColor: "text-blue-500" },
      ],
    },
    {
      title: "Tools",
      skills: [
        {
          name: "GitHub",
          icon: <SiGithub />,
          iconColor: isDark ? "text-white" : "text-black",
        },
        { name: "GitLab", icon: <SiGitlab />, iconColor: "text-orange-500" },
        { name: "Postman", icon: <SiPostman />, iconColor: "text-orange-500" },
        { name: "Swagger", icon: <SiSwagger />, iconColor: "text-green-500" },
        {
          name: "Cloudinary",
          icon: <SiCloudinary />,
          iconColor: "text-blue-500",
        },
        { name: "MinIO", icon: <SiMinio />, iconColor: "text-red-500" },
      ],
    },
  ];

  const accents = [
    {
      text: "text-orange-400",
      glow: "group-hover:shadow-orange-500/10",
      border: "group-hover:border-orange-400/30",
      dot: "bg-orange-400",
    },
    {
      text: "text-emerald-400",
      glow: "group-hover:shadow-emerald-500/10",
      border: "group-hover:border-emerald-400/30",
      dot: "bg-emerald-400",
    },
    {
      text: "text-cyan-400",
      glow: "group-hover:shadow-cyan-500/10",
      border: "group-hover:border-cyan-400/30",
      dot: "bg-cyan-400",
    },
    {
      text: "text-blue-400",
      glow: "group-hover:shadow-blue-500/10",
      border: "group-hover:border-blue-400/30",
      dot: "bg-blue-400",
    },
    {
      text: "text-purple-400",
      glow: "group-hover:shadow-purple-500/10",
      border: "group-hover:border-purple-400/30",
      dot: "bg-purple-400",
    },
    {
      text: "text-pink-400",
      glow: "group-hover:shadow-pink-500/10",
      border: "group-hover:border-pink-400/30",
      dot: "bg-pink-400",
    },
    {
      text: "text-sky-400",
      glow: "group-hover:shadow-sky-500/10",
      border: "group-hover:border-sky-400/30",
      dot: "bg-sky-400",
    },
    {
      text: "text-amber-400",
      glow: "group-hover:shadow-amber-500/10",
      border: "group-hover:border-amber-400/30",
      dot: "bg-amber-400",
    },
  ];

  const titleClass = isDark ? "text-white" : "text-slate-800";

  return (
    <section id="skills" className="relative flex justify-center py-24">
      <div className="w-full max-w-6xl px-6 sm:px-12 lg:px-16">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14 text-center">
          <HeadingSection
            classNameP="text-secondary text-base uppercase tracking-wider"
            classNameH2={`mt-2 text-3xl font-bold lg:text-4xl ${titleClass}`}
            children1="What I Know"
            children2="Tech Stack"
          />

          <p
            className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}>
            Technologies and tools I use to build modern, maintainable
            applications.
          </p>
        </motion.div>

        {/* Skills sphere */}
        <div className="relative mb-16">
          <SkillsSphere />
        </div>

        {/* Skill category cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => {
            const accent = accents[categoryIndex % accents.length];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: categoryIndex * 0.08,
                }}
                viewport={{ once: true, amount: 0.15 }}
                className={`
                  group relative overflow-hidden rounded-2xl border p-5
                  shadow-sm transition-all duration-500
                  hover:-translate-y-1 hover:shadow-xl
                  sm:p-6
                  ${
                    isDark
                      ? "border-white/[0.07] bg-slate-900/60 backdrop-blur-xl"
                      : "border-slate-200 bg-white"
                  }
                  ${accent.glow}
                  ${accent.border}
                `}>
                {/* Soft decorative glow */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-[0.08] blur-3xl ${accent.dot}`}
                />

                {/* Category heading */}
                <div className="relative mb-6 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${accent.dot} shadow-[0_0_12px_currentColor]`}
                    />
                    <h3
                      className={`text-sm font-bold tracking-wide sm:text-base ${
                        isDark ? "text-slate-100" : "text-slate-800"
                      }`}>
                      {category.title}
                    </h3>
                  </div>

                  <span
                    className={`font-mono text-xs font-semibold opacity-80 ${accent.text}`}>
                    {String(categoryIndex + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Skill badges */}
                <div className="relative flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: skillIndex * 0.06,
                      }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.06, y: -3 }}
                      className={`
                        flex cursor-default items-center gap-2 rounded-lg
                        border px-3 py-2 transition-all duration-300
                        ${
                          isDark
                            ? "border-white/[0.07] bg-slate-800/70 hover:border-white/20 hover:bg-slate-700/80"
                            : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white hover:shadow-md"
                        }
                      `}>
                      <span
                        className={`text-base ${skill.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                        {skill.icon}
                      </span>

                      <span
                        className={`whitespace-nowrap text-xs font-medium sm:text-sm ${
                          isDark ? "text-slate-200" : "text-slate-700"
                        }`}>
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Animated bottom accent */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full ${accent.dot}`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
