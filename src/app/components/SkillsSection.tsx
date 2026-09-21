"use client";
import { ReactNode } from "react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaPython,
  FaRobot,
  FaTools,
  FaCommentDots,
} from "react-icons/fa";
import {
  SiFastapi,
  SiOpenai,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiTypescript,
  SiMongodb,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { FiMonitor, FiServer } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

type Skill = { name: string; icon: ReactNode; color: string };

type Category = {
  title: string;
  blurb: string;
  icon: ReactNode;
  highlight?: boolean;
  skills: Skill[];
};

const categories: Category[] = [
  {
    title: "Frontend",
    blurb: "Fast, responsive interfaces for web and mobile.",
    icon: <FiMonitor />,
    skills: [
      { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
      { name: "React", icon: <FaReact />, color: "#61DAFB" },
      { name: "React Native", icon: <TbBrandReactNative />, color: "#38BDF8" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "#a1a1aa" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
      { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
      { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
    ],
  },
  {
    title: "Backend & Tools",
    blurb: "Secure, scalable APIs and the data behind them.",
    icon: <FiServer />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
      { name: "Express.js", icon: <SiExpress />, color: "#a1a1aa" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
      { name: "REST APIs", icon: <FaDatabase />, color: "#6366f1" },
      { name: "Python", icon: <FaPython />, color: "#3776AB" },
      { name: "FastAPI", icon: <SiFastapi />, color: "#009688" },
      { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
    ],
  },
  {
    title: "AI Engineering",
    blurb: "LLM agents wired into real backends — shipped in BlueDrop.",
    icon: <HiSparkles />,
    highlight: true,
    skills: [
      { name: "AI Agents", icon: <FaRobot />, color: "#8B5CF6" },
      { name: "LLM Tool Calling", icon: <FaTools />, color: "#F59E0B" },
      { name: "LLM APIs", icon: <SiOpenai />, color: "#10A37F" },
      { name: "Prompt Engineering", icon: <FaCommentDots />, color: "#EC4899" },
    ],
  },
];

const allSkills = categories.flatMap((c) => c.skills);

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {allSkills.map((skill) => (
        <span
          key={skill.name}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background-card text-sm text-foreground-muted whitespace-nowrap"
        >
          <span className="text-base" style={{ color: skill.color }}>
            {skill.icon}
          </span>
          {skill.name}
        </span>
      ))}
    </div>
  );
}

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="bg-background-secondary">
      <SectionHeading
        title="Skills & Technologies"
        subtitle="The tools and technologies I work with daily"
      />

      {/* Marquee — two identical groups so the -50% loop is seamless */}
      <div className="marquee mb-12">
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {categories.map((category, i) => (
          <SpotlightCard
            key={category.title}
            className={`rounded-2xl border bg-background-card p-6 ${
              category.highlight ? "ai-border border-transparent" : "border-border"
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            viewport={{ once: true }}
          >
            {category.highlight && <span className="ai-border-line" />}

            <div className="relative z-[3]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-accent-glow text-accent text-xl">
                  {category.icon}
                </div>
                <h3
                  className={`text-lg font-bold ${
                    category.highlight ? "gradient-text" : "text-foreground"
                  }`}
                >
                  {category.title}
                </h3>
              </div>
              <p className="text-sm text-foreground-muted mb-5">{category.blurb}</p>

              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border bg-background hover:border-border-hover transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span
                      className="text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: skill.color }}
                    >
                      {skill.icon}
                    </span>
                    <span className="text-sm font-medium text-foreground-muted group-hover:text-foreground transition-colors leading-tight">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
