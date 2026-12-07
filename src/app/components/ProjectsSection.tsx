"use client";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { FiExternalLink, FiGithub, FiLock } from "react-icons/fi";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge?: string;
};

const projects: Project[] = [
  {
    title: "HR Portal",
    description:
      "Built solo: an HR platform sold to companies, one database per company. Attendance with biometric and face-verified punch, payroll and payslips, letters with OTP e-sign, role-based access, an employee PWA and an AI 'Ask HR' assistant.",
    image: "/hr-portal.svg",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Redis",
      "Multi-tenant",
      "RBAC",
      "PWA",
    ],
    badge: "Built at FluxusForge · Private codebase",
  },
  {
    title: "BlueDrop",
    description:
      "Full-stack water delivery platform with storefront, admin panel and a Python tool-calling AI agent that takes orders by chat. WhatsApp ordering, Razorpay payments, distance-based delivery, live tracking and PWA.",
    image: "/bluedrop.svg",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "FastAPI",
      "AI Agents",
      "Razorpay",
    ],
    liveUrl: "https://blue-drop-landing.vercel.app",
    githubUrl: "https://github.com/aditya6296",
  },
  {
    title: "Square Foundation",
    description:
      "A comprehensive scholarship management platform built with the MERN stack. Students can explore and apply for scholarships, while administrators manage applications and post opportunities through a dedicated dashboard.",
    image: "/square-foundation.png",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    liveUrl: "https://square-foundation-frontend.vercel.app",
    githubUrl: "https://github.com/aditya6296",
  },
  {
    title: "Quiz App",
    description:
      "An interactive quiz application featuring auto-switching questions with countdown timer, real-time score tracking, and responsive design across all devices.",
    image: "/quiz-app.png",
    tags: ["React", "JavaScript", "CSS"],
    liveUrl: "https://quiz-project-46fj.vercel.app",
    githubUrl: "https://github.com/aditya6296",
  },
];

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        title="Featured Projects"
        subtitle="Some of the projects I've built and am proud of"
      />

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, i) => (
          <SpotlightCard
            key={project.title}
            tilt={4}
            className="group relative rounded-2xl border border-border bg-background-card overflow-hidden hover:border-accent/30 transition-colors duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Project Image */}
            <div className="relative h-52 sm:h-56 overflow-hidden bg-background-secondary">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-background-card via-transparent to-transparent opacity-60" />

              {/* Action buttons overlay */}
              {(project.liveUrl || project.githubUrl) && (
              <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-accent text-white shadow-lg hover:bg-accent-light transition-colors"
                    aria-label="View live"
                  >
                    <FiExternalLink size={20} />
                  </a>
                )}
                {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-background-card/90 text-foreground border border-border shadow-lg hover:bg-background-card transition-colors"
                  aria-label="View source"
                >
                  <FiGithub size={20} />
                </a>
                )}
              </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent-glow text-accent border border-accent/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-foreground-muted text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Bottom link, or a note when the code is private */}
              {project.liveUrl || project.githubUrl ? (
                <a
                  href={project.liveUrl ?? project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-accent hover:text-accent-light transition-colors group/link"
                >
                  View Project
                  <FiExternalLink
                    size={14}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                  />
                </a>
              ) : project.badge ? (
                <span className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-foreground-muted">
                  <FiLock size={14} className="text-accent" />
                  {project.badge}
                </span>
              ) : null}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
