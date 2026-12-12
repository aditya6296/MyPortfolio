"use client";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { formatDate, posts } from "../writing/posts";

export default function WritingSection() {
  return (
    <SectionWrapper id="writing">
      <SectionHeading
        title="Writing"
        subtitle="Notes on real problems from production, and what they taught me"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post, i) => (
          <SpotlightCard
            key={post.slug}
            className="group rounded-2xl border border-border bg-background-card hover:border-accent/30 transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            viewport={{ once: true }}
          >
            <Link href={`/writing/${post.slug}`} className="flex h-full flex-col p-6 sm:p-7">
              <p className="text-xs font-mono text-foreground-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMins} min read
              </p>
              <h3 className="mt-3 text-xl font-bold text-foreground leading-snug group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <p className="mt-3 text-sm text-foreground-muted leading-relaxed">{post.summary}</p>
              <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[11px] font-mono rounded-md border border-border text-foreground-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  Read
                  <FiArrowRight size={14} />
                </span>
              </div>
            </Link>
          </SpotlightCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
