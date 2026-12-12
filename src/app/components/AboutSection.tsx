"use client";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { FiActivity, FiDatabase, FiShield, FiFileText } from "react-icons/fi";

/** How I work — each principle carries one piece of evidence from real work. */
const principles = [
  {
    icon: <FiActivity size={20} />,
    title: "Measure, then optimise",
    proof:
      "The busiest endpoint never answered under 500 ms. I measured why, moved it to an in-memory cache, and kept it correct across a cluster.",
  },
  {
    icon: <FiDatabase size={20} />,
    title: "Let the database enforce the rule",
    proof:
      "Duplicate requests are refused by unique indexes, not by hoping every code path remembers to check.",
  },
  {
    icon: <FiShield size={20} />,
    title: "Make retries harmless",
    proof:
      "Background jobs retry on failure, so each one is written to run twice without doing anything twice.",
  },
  {
    icon: <FiFileText size={20} />,
    title: "Write it down",
    proof:
      "I audit my own code for security, bugs and edge cases, and fix the findings in priority order.",
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeading title="About Me" subtitle="What I build, and how I think about it" />

      <div className="grid lg:grid-cols-5 gap-12 items-start">
        {/* Story */}
        <motion.div
          className="lg:col-span-3 space-y-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-lg leading-relaxed text-foreground-muted">
            I&apos;m <span className="text-foreground font-semibold">Aditya Kumar</span>,
            a full-stack engineer who leans towards the backend: data models,
            APIs, caching, queues and the parts that must not break on payroll
            day.
          </p>
          <p className="text-lg leading-relaxed text-foreground-muted">
            At <span className="text-foreground font-medium">FluxusForge</span> I
            designed and built our HR product as the sole engineer — a multi-tenant
            SaaS that covers attendance from biometric
            machines and face-verified punches, payroll, letters with OTP
            e&#8209;sign, role-based access and an employee app. It runs in
            production at multiple companies.
          </p>
          <p className="text-lg leading-relaxed text-foreground-muted">
            I also build AI features into real products: tool-calling agents
            that take orders by chat, and an assistant that answers HR
            questions from a company&apos;s own data — with a confirmation step
            in front of anything that can&apos;t be undone.
          </p>
          <p className="text-lg leading-relaxed text-foreground-muted">
            Right now I&apos;m going deeper into system design: how the things I
            built hold up at ten times the load, and what I would change.
          </p>
        </motion.div>

        {/* Principles */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-accent">
            How I work
          </p>
          {principles.map((item, i) => (
            <SpotlightCard
              key={item.title}
              className="group p-5 rounded-2xl border border-border bg-background-card hover:border-accent/30 transition-colors duration-300"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-accent-glow text-accent shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {item.proof}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
