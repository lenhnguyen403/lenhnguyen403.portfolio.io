import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../../context/ThemeContext";

import {
  SiSpring,
  SiSpringboot,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiElasticsearch,
  SiMongodb,
  SiDocker,
  SiJenkins,
  SiApachekafka,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiVite,
  SiAwslambda,
  SiExpress,
  SiCloudinary,
  SiVercel,
  SiKubernetes,
  SiJhipster,
  SiJsonwebtokens,
  SiClerk,
  SiKeycloak,
  SiTypescript,
  SiNestjs,
  SiAngular,
  SiRender,
  SiNetlify,
  SiMinio,
  SiDart, SiFlutter
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { FaJava, FaAws } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";
import { GrOracle } from "react-icons/gr";

/* ================= TAG ================= */

const Tag = ({ position, icon, name }) => {
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();

  return (
    <Html position={position} center distanceFactor={20}>
      <div
        className={`relative flex flex-col items-center gap-2
          select-none cursor-pointer transition-all duration-500
          ${hovered ? "scale-[1.3] z-50" : "hover:scale-110"}
        `}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}>
        {/* Icon container */}
        <div
          className={`
            relative flex items-center justify-center
            w-[76px] h-[76px] rounded-2xl
            backdrop-blur-xl border
            transition-all duration-500
            ${
              theme === "dark"
                ? "bg-slate-900/75 border-white/[0.12]"
                : "bg-white/80 border-black/[0.08]"
            }
            ${
              hovered
                ? "border-cyan-400/60 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
                : "shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
            }
          `}>
          {/* Inner gradient */}
          <div
            className={`
              absolute inset-[1px] rounded-2xl
              ${
                theme === "dark"
                  ? "bg-gradient-to-br from-white/[0.07] to-transparent"
                  : "bg-gradient-to-br from-white/80 to-transparent"
              }
            `}
          />

          {/* Icon */}
          <div className="relative text-[38px] transition-transform duration-500">
            {icon}
          </div>

          {/* Bottom glow */}
          <div
            className={`
              absolute -bottom-1 left-1/4 right-1/4
              h-[2px] blur-md rounded-full
              transition-opacity duration-500
              ${hovered ? "opacity-100 bg-cyan-400" : "opacity-0"}
            `}
          />
        </div>

        {/* Tooltip */}
        <div
          className={`
            absolute top-[84px] px-3 py-1.5
            rounded-lg border backdrop-blur-xl
            text-xs font-semibold whitespace-nowrap
            transition-all duration-300
            ${
              theme === "dark"
                ? "bg-slate-900/90 border-white/10 text-white"
                : "bg-white/95 border-black/10 text-slate-800"
            }
            ${
              hovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2 pointer-events-none"
            }
          `}>
          {name}
        </div>
      </div>
    </Html>
  );
};

/* ================= CLOUD ================= */

const Cloud = ({ radius = 17, skills }) => {
  const ref = useRef(null);

  const points = useMemo(() => {
    const temp = [];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < skills.length; i++) {
      const y = 1 - (i / (skills.length - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      temp.push([x * radius, y * radius, z * radius]);
    }

    return temp;
  }, [radius, skills.length]);

  useFrame((_state, delta) => {
    if (!ref.current) return;

    ref.current.rotation.y += delta * 0.075;
    ref.current.rotation.x += delta * 0.025;
  });

  return (
    <group ref={ref}>
      {/* Orbital rings */}
      <mesh rotation={[0.8, 0.2, 0.3]}>
        <torusGeometry args={[radius * 1.15, 0.025, 8, 120]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[1.5, 0.8, 0.5]}>
        <torusGeometry args={[radius * 1.2, 0.018, 8, 120]} />
        <meshBasicMaterial
          color="#818cf8"
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[0.3, 1.2, 1.4]}>
        <torusGeometry args={[radius * 1.25, 0.015, 8, 120]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Central glowing core */}
      <mesh>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.12} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.3} />
      </mesh>

      {/* Technology icons */}
      {points.map((pos, i) => (
        <Tag
          key={skills[i].name}
          position={pos}
          icon={skills[i].icon}
          name={skills[i].name}
        />
      ))}
    </group>
  );
};

/* ================= MAIN ================= */
const SkillsSphere = () => {
  const { theme } = useTheme();
  const fogColor = theme === "dark" ? "#202025" : "#f8fafc";

  /* ===== Skills Sphere Data ===== */
  const skills = useMemo(
    () => [
      {
        name: "Java",
        icon: <FaJava color={`${theme === "dark" ? "#e06c00" : "#ea2d2e"}`} />,
      },
      { name: "TypeScript", icon: <SiTypescript color="#2f74c0" /> },
      {
        name: "Spring",
        icon: (
          <SiSpring color={`${theme === "dark" ? "#6db33f" : "#6cb52d"}`} />
        ),
      },
      {
        name: "Spring Boot",
        icon: (
          <SiSpringboot color={`${theme === "dark" ? "#6db33f" : "#6cb52d"}`} />
        ),
      },
      { name: "Node.js", icon: <FaNodeJs color="#417e38" /> },
      { name: "Express", icon: <SiExpress color="" /> },
      { name: "NestJS", icon: <SiNestjs color="red" /> },
      {
        name: "React",
        icon: <SiReact color={`${theme === "dark" ? "#58c4dc" : "#087ea4"}`} />,
      },
      { name: "Angular", icon: <SiAngular color="red" /> },
      {
        name: "Vite",
        icon: <SiVite color={`${theme === "dark" ? "#fdc700" : "#9754ff"}`} />,
      },
      { name: "Tailwindcss", icon: <SiTailwindcss color="#00bcff" /> },
      {
        name: "MySQL",
        icon: <SiMysql color={`${theme === "dark" ? "#f29111" : "#00758f"}`} />,
      },
      {
        name: "MongoDB",
        icon: (
          <SiMongodb color={`${theme === "dark" ? "#00ed64" : "#00a35c"}`} />
        ),
      },
      { name: "PostgreSQL", icon: <SiPostgresql color="#3b82f6" /> },
      { name: "Oracle", icon: <GrOracle color="red" /> },
      { name: "Redis", icon: <SiRedis color="#ef4444" /> },
      { name: "Kafka", icon: <SiApachekafka color={`${theme === 'dark' ? "#94a3b8" : '#000' }`}/> },
      { name: "KeyCloak", icon: <SiKeycloak color="#1d63ed" /> },
      { name: "JWT", icon: <SiJsonwebtokens color="red" /> },
      { name: "Docker", icon: <SiDocker color="#1d63ed" /> },
      {
        name: "Vercel",
        icon: <SiVercel color={`${theme === "dark" ? "white" : "black"}`} />,
      },
      {
        name: "Render",
        icon: <SiRender color={`${theme === "dark" ? "white" : "black"}`} />,
      },
      {
        name: "Netlify",
        icon: <SiNetlify color={`${theme === "dark" ? "white" : "#05b7b5"}`} />,
      },
      { name: "Cloudinary", icon: <SiCloudinary color="#3448c5" /> },
      { name: "MinIO", icon: <SiMinio color="red" /> },
      // { name: "Elasticsearch", icon: <SiElasticsearch color="#eab308" /> },
      // { name: "Jenkins", icon: <SiJenkins color="#f87171" /> },
      // { name: "Kubernetes", icon: <SiKubernetes color="#1d63ed" /> },
      // { name: "AWS", icon: <FaAws color="#f97316" /> },
      // { name: "Lambda", icon: <SiAwslambda color="#f97316" /> },
      { name: "Dart", icon: <SiDart color={`${theme === 'dark' ? "#29b5f5" : "#015699"}`} /> },
      { name: "Flutter", icon: <SiFlutter color="#31b9f6" /> },
    ],
    [theme],
  );

  return (
    <div className="relative w-full h-[600px] overflow-hidden cursor-grab active:cursor-grabbing">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-72 h-72 rounded-full bg-cyan-500/[0.05] blur-[100px] top-1/4 left-1/4" />
        <div className="absolute w-72 h-72 rounded-full bg-blue-500/[0.05] blur-[100px] bottom-1/4 right-1/4" />
      </div>

      <Canvas camera={{ position: [0, 0, 45], fov: 55 }} dpr={[1, 2]}>
        <fog attach="fog" args={[fogColor, 35, 85]} />

        <Cloud radius={19} skills={skills} />
      </Canvas>
    </div>
  );
};

export default SkillsSphere;
