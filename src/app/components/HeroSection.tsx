"use client";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FiArrowDown, FiArrowRight, FiDownload } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { MouseEvent, useEffect, useState } from "react";
import NeuralBackground from "./NeuralBackground";
import AgentTerminal from "./AgentTerminal";
import Magnetic from "./Magnetic";

const roles = [
  "Full-stack engineer",
  "Backend & systems",
  "Multi-tenant SaaS",
  "AI in production",
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && text === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setText(
        isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  // Soft glow that trails the cursor across the hero
  const glowX = useSpring(useMotionValue(-600), { stiffness: 60, damping: 20 });
  const glowY = useSpring(useMotionValue(-600), { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(600px circle at ${glowX}px ${glowY}px, var(--accent-glow), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-24 lg:pt-32"
      onMouseMove={handleMouseMove}
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Aurora Orbs */}
      <div className="aurora absolute top-1/4 -left-32 w-96 h-96 bg-[var(--gradient-start)] rounded-full opacity-[0.16] blur-[128px]" />
      <div className="aurora aurora-slow absolute bottom-1/4 -right-32 w-96 h-96 bg-[var(--gradient-end)] rounded-full opacity-[0.16] blur-[128px]" />
      <div className="aurora aurora-slow absolute -top-24 right-1/3 w-80 h-80 bg-cyan-400 rounded-full opacity-[0.07] blur-[128px]" />

      {/* Neural mesh + cursor glow */}
      <NeuralBackground />
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: glow }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* AI Badge */}
            <motion.div
              className="ai-border inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-mono text-foreground-muted"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="ai-border-line" />
              <HiSparkles className="text-accent" />
              Building HR SaaS <span className="text-accent">@</span> FluxusForge
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <span className="text-foreground">Hi, I&apos;m</span>
              <br />
              <span className="gradient-text">Aditya Kumar</span>
            </motion.h1>

            {/* Typewriter Role */}
            <motion.div
              className="mt-6 h-10 flex items-center justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-xl sm:text-2xl text-foreground-muted font-mono">
                {text}
                <span className="animate-pulse text-accent">|</span>
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="mt-6 text-foreground-muted text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              As the{" "}
              <span className="text-foreground font-medium">
                sole engineer at FluxusForge
              </span>
              , I designed and built a multi-tenant HR SaaS — attendance,
              payroll, e‑sign and access control — now in production at
              multiple companies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {/* Kept still on purpose: no magnetic pull, shine or glow */}
              <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-mid)] text-white font-medium shadow-md shadow-accent/20 hover:opacity-90 transition-opacity duration-200"
                >
                  {/* Short label on phones keeps both buttons on one row */}
                  <span className="sm:hidden">My work</span>
                  <span className="hidden sm:inline">View my work</span>
                  <FiArrowRight />
                </a>
              <Magnetic strength={0.1}>
                <a
                  href="/Aditya-Kumar-Resume.pdf"
                  download="Aditya-Kumar-Resume.pdf"
                  className="btn-shine group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass hover:border-border-hover text-foreground font-medium transition-colors duration-300"
                >
                  <FiDownload className="group-hover:-translate-y-0.5 transition-transform" />
                  Resume
                </a>
              </Magnetic>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="mt-10 flex items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <a
                href="https://www.linkedin.com/in/aditya-kumar-26a163255/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:border-accent/50 text-foreground-muted hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://github.com/aditya6296"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:border-accent/50 text-foreground-muted hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Image + Agent Terminal */}
          <motion.div
            className="relative flex flex-col items-center gap-8 w-full lg:w-[24rem] shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64">
              {/* Glow Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] opacity-20 blur-2xl animate-pulse" />
              {/* Rotating Border Ring */}
              <div className="ring-spin absolute -inset-1 rounded-full opacity-80" />
              {/* Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background">
                <Image
                  src="/aditya-profile.jpg"
                  alt="Aditya Kumar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -top-2 -right-10 px-4 py-2 rounded-xl glass border border-glass-border shadow-lg"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <span className="text-sm font-medium">
                  <span className="gradient-text font-semibold">In production</span>
                </span>
              </motion.div>
            </div>

            <AgentTerminal />
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-foreground-muted hover:text-accent transition-colors"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <FiArrowDown size={16} />
        </motion.a>
      </motion.div>
    </section>
  );
}
