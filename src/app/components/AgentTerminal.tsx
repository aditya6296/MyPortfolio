"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type Line = { kind: "cmd" | "tool" | "ok"; text: string };

const script: Line[] = [
  { kind: "cmd", text: 'agent.run("who is aditya?")' },
  { kind: "tool", text: "tool: get_profile()" },
  { kind: "tool", text: "tool: list_projects()" },
  { kind: "ok", text: "Full-stack engineer, backend-heavy" },
  { kind: "ok", text: "Built solo: multi-tenant HR SaaS" },
  { kind: "ok", text: "Stack: Fastify · MongoDB · Redis · React" },
];

const TYPE_SPEED = 38;
const LINE_DELAY = 420;
const RESTART_DELAY = 6000;

const prefix = { cmd: "$", tool: "→", ok: "✓" };
const prefixColor = {
  cmd: "text-accent",
  tool: "text-amber-400",
  ok: "text-green-400",
};

/**
 * Decorative terminal that plays a scripted "agent run" — the command types
 * out, then tool calls and results appear line by line, and it loops.
 */
export default function AgentTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  // step = number of fully shown lines; typed = chars shown of the command
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const cmdLength = script[0].text.length;
    let timer: ReturnType<typeof setTimeout>;

    if (step === 0 && typed < cmdLength) {
      timer = setTimeout(() => setTyped(typed + 1), TYPE_SPEED);
    } else if (step < script.length) {
      timer = setTimeout(() => setStep(step + 1), LINE_DELAY);
    } else {
      timer = setTimeout(() => {
        setStep(0);
        setTyped(0);
      }, RESTART_DELAY);
    }

    return () => clearTimeout(timer);
  }, [inView, reduceMotion, step, typed]);

  const shownLines = reduceMotion ? script.length : step;
  const running = !reduceMotion && step < script.length;

  return (
    <div
      ref={ref}
      className="ai-border w-full max-w-sm rounded-2xl glass shadow-2xl shadow-accent/10 text-left"
      aria-hidden="true"
    >
      <span className="ai-border-line" />

      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-glass-border">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        <span className="ml-2 text-xs font-mono text-foreground-muted">
          aditya-agent
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-foreground-muted">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              running ? "bg-amber-400 animate-pulse" : "bg-green-400"
            }`}
          />
          {running ? "running" : "done"}
        </span>
      </div>

      {/* Output — fixed height so typing never shifts the layout */}
      <div className="px-4 py-3 h-[168px] font-mono text-xs sm:text-[13px] leading-6 overflow-hidden">
        {script.map((line, i) => {
          const isTypingCmd = i === 0 && !reduceMotion && step === 0;
          if (i >= shownLines && !isTypingCmd) return null;
          const text = isTypingCmd ? line.text.slice(0, typed) : line.text;

          return (
            <div key={i} className="flex gap-2 whitespace-nowrap">
              <span className={prefixColor[line.kind]}>{prefix[line.kind]}</span>
              <span
                className={
                  line.kind === "tool" ? "text-foreground-muted" : "text-foreground"
                }
              >
                {text}
                {isTypingCmd && <span className="animate-pulse text-accent">▋</span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
