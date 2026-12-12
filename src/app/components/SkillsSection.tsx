"use client";
import { ReactNode } from "react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { FaRobot, FaTools, FaLayerGroup, FaSearch, FaPlug, FaCommentDots } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import {
  SiNodedotjs,
  SiFastify,
  SiExpress,
  SiMongodb,
  SiRedis,
  SiZod,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiPwa,
  SiNginx,
  SiPm2,
  SiAmazons3,
  SiGithubactions,
  SiPuppeteer,
  SiGit,
  SiPython,
  SiFastapi,
  SiOpenai,
  SiOnnx,
} from "react-icons/si";
import { FiCloud, FiMonitor, FiServer } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

type Skill = { name: string; icon: ReactNode; color: string };

type Category = {
  title: string;
  /** Where these were used for real — evidence, not adjectives. */
  usedIn: string;
  icon: ReactNode;
  skills: Skill[];
};

const categories: Category[] = [
  {
    title: "Backend & data",
    usedIn: "Where most of my time goes: the HR Portal API, its queues and its data.",
    icon: <FiServer />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
      { name: "Fastify", icon: <SiFastify />, color: "#a1a1aa" },
      { name: "Express", icon: <SiExpress />, color: "#a1a1aa" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
      { name: "Redis", icon: <SiRedis />, color: "#DC382D" },
      { name: "Job queues", icon: <FaLayerGroup />, color: "#F59E0B" },
      { name: "Zod", icon: <SiZod />, color: "#3E67B1" },
      { name: "REST APIs", icon: <FaPlug />, color: "#6366f1" },
    ],
  },
  {
    title: "Frontend",
    usedIn: "The HR web app and the employee PWA; BlueDrop's storefront.",
    icon: <FiMonitor />,
    skills: [
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
      { name: "React", icon: <SiReact />, color: "#61DAFB" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "#a1a1aa" },
      { name: "Vite", icon: <SiVite />, color: "#9B6BFF" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
      { name: "PWA & push", icon: <SiPwa />, color: "#8B5CF6" },
      { name: "React Native", icon: <TbBrandReactNative />, color: "#38BDF8" },
    ],
  },
  {
    title: "Infra & delivery",
    usedIn: "Deploying and running every company's stack.",
    icon: <FiCloud />,
    skills: [
      { name: "Nginx", icon: <SiNginx />, color: "#009639" },
      { name: "PM2", icon: <SiPm2 />, color: "#a1a1aa" },
      { name: "AWS S3", icon: <SiAmazons3 />, color: "#569A31" },
      { name: "GitHub Actions", icon: <SiGithubactions />, color: "#2088FF" },
      { name: "Puppeteer", icon: <SiPuppeteer />, color: "#40B5A4" },
      { name: "Git", icon: <SiGit />, color: "#F05032" },
    ],
  },
  {
    title: "AI in products",
    usedIn: "BlueDrop's ordering agent, the 'Ask HR' assistant, face-verified punch.",
    icon: <HiSparkles />,
    skills: [
      { name: "Tool calling", icon: <FaTools />, color: "#F59E0B" },
      { name: "AI agents", icon: <FaRobot />, color: "#8B5CF6" },
      { name: "RAG", icon: <FaSearch />, color: "#F472B6" },
      { name: "LLM APIs", icon: <SiOpenai />, color: "#10A37F" },
      { name: "Python", icon: <SiPython />, color: "#3776AB" },
      { name: "FastAPI", icon: <SiFastapi />, color: "#009688" },
      { name: "Prompt engineering", icon: <FaCommentDots />, color: "#EC4899" },
      { name: "ONNX Runtime — SFace", icon: <SiOnnx />, color: "#a1a1aa" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="bg-background-secondary">
      <SectionHeading
        title="Skills & Technologies"
        subtitle="What I have shipped to production with — grouped by where I used it"
      />

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        {categories.map((category, i) => (
          <SpotlightCard
            key={category.title}
            className="rounded-2xl border border-border bg-background-card p-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="relative z-[3]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-accent-glow text-accent text-xl">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
              </div>
              <p className="text-sm text-foreground-muted mb-5">{category.usedIn}</p>

              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-background text-sm font-medium text-foreground-muted"
                  >
                    <span className="text-base shrink-0" style={{ color: skill.color }}>
                      {skill.icon}
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
