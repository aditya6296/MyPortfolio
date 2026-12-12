"use client";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { FiArrowUpRight, FiExternalLink, FiGithub, FiLock } from "react-icons/fi";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  /** Only a repository link — never a bare profile link posing as "source". */
  githubUrl?: string;
};

/* ── The flagship ────────────────────────────────────────────────────────── */

const featured = {
  title: "HR Portal",
  kicker: "Multi-tenant HR SaaS · built solo",
  description:
    "An HR platform that companies buy as a product: attendance, payroll, letters with e-sign, role-based access and an employee app. In production at multiple companies.",
  highlights: [
    "Permissions served from memory, kept in step across servers with Redis pub/sub",
    "Background jobs for device sync, reminders and AI screening, each with its own retry rules",
    "Duplicate requests refused by the database, not by application checks",
  ],
  image: "/hr-portal.svg",
  imageTall: "/hr-portal-tall.svg",
  tags: ["Fastify", "MongoDB", "Redis", "React", "TypeScript", "PWA"],
  badge: "Built at FluxusForge · Private codebase",
};

/* ── Other work ──────────────────────────────────────────────────────────── */

const projects: Project[] = [
  {
    title: "BlueDrop",
    description:
      "Full-stack water delivery platform with storefront, admin panel and a Python tool-calling AI agent that takes orders by chat. WhatsApp ordering, Razorpay payments, distance-based delivery, live tracking and PWA.",
    image: "/bluedrop.svg",
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB", "FastAPI", "AI Agents", "Razorpay"],
    liveUrl: "https://blue-drop-landing.vercel.app",
  },
  {
    title: "Square Foundation",
    description:
      "A scholarship management platform on the MERN stack. Students explore and apply for scholarships; administrators review applications and post new opportunities from a dashboard.",
    image: "/square-foundation.png",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    liveUrl: "https://square-foundation-frontend.vercel.app",
  },
];

const earlier = [
  {
    title: "Quiz App",
    description: "Timed questions with auto-advance and live scoring.",
    tags: "React · JavaScript",
    url: "https://quiz-project-46fj.vercel.app",
  },
];

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        title="Featured Projects"
        subtitle="One product in production, and the projects that led to it"
      />

      {/* Flagship: wide card */}
      <SpotlightCard
        className="group relative rounded-2xl border border-border bg-background-card overflow-hidden hover:border-accent/30 transition-colors duration-500"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="grid lg:grid-cols-5">
          <div
            className="relative block lg:col-span-3 aspect-[2/1] lg:aspect-auto lg:min-h-[22rem] overflow-hidden bg-background-secondary"
          >
            {/* Wide cover on phones and tablets; beside the text on desktop
                the column is nearly 4:3, so a taller cover fills it uncropped. */}
            <Image
              src={featured.image}
              alt="HR Portal"
              fill
              priority
              sizes="100vw"
              className="object-cover lg:hidden transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <Image
              src={featured.imageTall}
              alt=""
              fill
              priority
              sizes="60vw"
              className="hidden lg:block object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-2 p-6 sm:p-8 flex flex-col">
            <p className="text-xs font-mono uppercase tracking-widest text-accent">
              {featured.kicker}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-foreground">{featured.title}</h3>
            <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
              {featured.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {featured.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-foreground leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent-glow text-accent border border-accent/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-foreground-muted">
                <FiLock size={12} className="text-accent" />
                {featured.badge}
              </span>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Other projects */}
      <div className="mt-6 lg:mt-8 grid md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, i) => (
          <SpotlightCard
            key={project.title}
            tilt={4}
            className="group relative rounded-2xl border border-border bg-background-card overflow-hidden hover:border-accent/30 transition-colors duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="relative h-52 sm:h-56 overflow-hidden bg-background-secondary">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-card via-transparent to-transparent opacity-60" />
            </div>

            <div className="p-6">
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

              <div className="mt-5 flex flex-wrap items-center gap-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-light transition-colors"
                  >
                    Live site
                    <FiExternalLink size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground-muted hover:text-foreground transition-colors"
                  >
                    <FiGithub size={14} />
                    Source
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Earlier, smaller work: one line each */}
      <div className="mt-10">
        <p className="text-xs font-mono uppercase tracking-widest text-foreground-muted">
          Earlier work
        </p>
        <ul className="mt-3 divide-y divide-border border-y border-border">
          {earlier.map((e) => (
            <li key={e.title}>
              <a
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4 hover:text-accent transition-colors"
              >
                <span className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {e.title}
                </span>
                <span className="text-sm text-foreground-muted">{e.description}</span>
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-mono text-foreground-muted">
                  {e.tags}
                  <FiArrowUpRight className="group-hover:text-accent transition-colors" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
