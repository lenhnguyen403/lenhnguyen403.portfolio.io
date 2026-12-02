import { motion } from "motion/react";
import {
  SiSpring,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiElasticsearch,
  SiMongodb,
  SiVite,
  SiMui,
  SiTailwindcss,
  SiDocker,
  SiJenkins,
  SiApachekafka,
  SiPrometheus,
  SiGrafana,
  SiReact,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiSwagger,
  SiSonarqube,
  SiJsonwebtokens,
  SiSocketdotio,
  SiClerk,
  SiAmazonec2,
  SiAwselasticloadbalancing,
  SiAwslambda,
  SiAmazons3,
  SiAmazoniam,
  SiExpress,
  SiKubernetes,
  SiJhipster,
  SiGitlab,
  SiNestjs,
  SiAntdesign,
  SiRender,
  SiNetlify,
  SiRabbitmq,
  SiMinio,
  SiCloudinary,
  SiKeycloak,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa6";
import { BiLogoTypescript } from "react-icons/bi";
import {
  FaJava,
  FaAws,
  FaShieldAlt,
  FaCloud,
  FaDatabase,
  FaRobot,
  FaCode,
  FaAngular,
} from "react-icons/fa";

import { useTheme } from "../context/ThemeContext";
import SkillsSphere from "./canvas/SkillsSphere";
import HeadingSection from "./common/HeadingSection";
import { GrOracle } from "react-icons/gr";

const Skills = () => {
  const { theme } = useTheme();

  /* ===== Skills Categories Data ===== */
  const skillCategories = [
    {
      title: "Programming Language",
      color: "from-gray-400 to-slate-600",
      skills: [
        { name: "Java", icon: <FaJava />, iconColor: "text-orange-500" },
        {
          name: "TypeScript",
          icon: <BiLogoTypescript />,
          iconColor: theme === `dark` ? "text-cyan-500" : "text-blue-500",
        },
      ],
    },
    {
      title: "Backend",
      color: "from-gray-400 to-slate-600",
      skills: [
        { name: "Spring", icon: <SiSpring />, iconColor: "text-green-500" },
        {
          name: "Spring Boot",
          icon: <SiSpringboot />,
          iconColor: "text-green-500",
        },
        { name: "Node.js", icon: <FaNodeJs />, iconColor: "text-green-600" },
        { name: "Express", icon: <SiExpress />, iconColor: "text-white-500" },
        { name: "NestJS", icon: <SiNestjs />, iconColor: "text-red-500" },
      ],
    },
    {
      title: "Frontend",
      color: "from-gray-400 to-slate-600",
      skills: [
        { name: "React", icon: <SiReact />, iconColor: "text-cyan-400" },
        { name: "Angular", icon: <FaAngular />, iconColor: "text-red-600" },
        {
          name: "Vite",
          icon: <SiVite />,
          iconColor: theme === "dark" ? "text-yellow-400" : "text-purple-500",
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
      color: "from-gray-400 to-slate-600",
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
        // { name: "Elasticsearch", icon: <SiElasticsearch />, iconColor: "text-yellow-400" },
      ],
    },
    {
      title: "Message Broker",
      color: "from-gray-400 to-slate-600",
      skills: [
        {
          name: "Kafka",
          icon: <SiApachekafka />,
          iconColor: theme === "dark" ? "text-gray-300" : "text-gray-700",
        },
        // {
        //   name: "RabbitMQ",
        //   icon: <SiRabbitmq />,
        //   iconColor: "text-orange-500",
        // },
      ],
    },
    {
      title: "Authentication & Authorization",
      color: "from-gray-400 to-slate-600",
      skills: [
        { name: "Keycloak", icon: <SiKeycloak />, iconColor: "text-blue-700" },
        { name: "JWT", icon: <SiJsonwebtokens />, iconColor: "text-red-400" },
        // { name: "Clerk", icon: <SiClerk />, iconColor: "text-purple-700" },
      ],
    },
    {
      title: "DevOps",
      color: "from-gray-400 to-slate-600",
      skills: [
        { name: "Docker", icon: <SiDocker />, iconColor: "text-blue-500" },
        // { name: "Vercel", icon: <SiVercel />, iconColor: "text-black-500" },
        // { name: "Render", icon: <SiRender />, iconColor: "text-black-500" },
        // { name: "Netlify", icon: <SiNetlify />, iconColor: "text-green-400" },
        // { name: "Kubernetes", icon: <SiKubernetes />, iconColor: "text-blue-500" },
        // { name: "Jenkins", icon: <SiJenkins />, iconColor: "text-red-400" },
        // { name: "Prometheus", icon: <SiPrometheus />, iconColor: "text-orange-500" },
        // { name: "Grafana", icon: <SiGrafana />, iconColor: "text-orange-400" },
      ],
    },

    {
      title: "Tools",
      color: "from-gray-400 to-slate-600",
      skills: [
        // { name: "Git", icon: <SiGit />, iconColor: "text-orange-500" },
        {
          name: "GitHub",
          icon: <SiGithub />,
          iconColor: theme === "dark" ? "text-white" : "text-black",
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
        // { name: "JHipster", icon: <SiJhipster />, iconColor: "text-blue-500" },
        // { name: "SonarQube", icon: <SiSonarqube />, iconColor: "text-sky-400" },
      ],
    },
  ];

  const titleClass = theme === "dark" ? "text-white" : "text-slate-800";

  return (
    <section id="skills" className="py-24 relative flex justify-center">
      <div className="w-full max-w-6xl px-8 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          <HeadingSection
            classNameP={"text-secondary text-base uppercase tracking-wider"}
            classNameH2={`text-3xl lg:text-4xl font-bold mt-2 ${titleClass}`}
            children1={"What I Know"}
            children2={"Tech Stack"}
          />
        </motion.div>

        <div className="mb-12">
          <SkillsSphere />
        </div>

        <div className="space-y-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}>
              <h3
                className={`text-base font-semibold mb-3 bg-linear-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    className="skill-item px-4 py-2.5 rounded-lg border border-primary/20 flex items-center gap-2 hover:border-primary/40 transition-all cursor-pointer">
                    <span className={`${skill.iconColor} text-lg`}>
                      {skill.icon}
                    </span>
                    <span
                      className={`text-sm font-medium ${theme === "dark" ? "text-white" : "text-slate-700"}`}>
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
