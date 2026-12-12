import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Prose from "../Prose";
import { formatDate, postBySlug, posts } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} | Aditya Kumar`,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article" },
  };
}

export default async function PostPage({ params }: Props) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();

  const next = posts.find((p) => p.slug !== post.slug);

  return (
    <>
      <Navbar />
      <main className="px-4 sm:px-6 lg:px-8">
        <article className="max-w-2xl mx-auto pt-28 md:pt-36 pb-16">
          <Link
            href="/#writing"
            className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent transition-colors"
          >
            <FiArrowLeft size={14} />
            All writing
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent-glow text-accent border border-accent/20"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-foreground">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-foreground-muted leading-relaxed">{post.summary}</p>
            <p className="mt-6 text-sm font-mono text-foreground-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMins} min read
            </p>
          </header>

          <div className="mt-10 pt-10 border-t border-border">
            <Prose blocks={post.body} />
          </div>

          <p className="mt-12 text-sm text-foreground-muted italic">
            Code samples are written for this article, not taken from any product.
          </p>

          {next && (
            <Link
              href={`/writing/${next.slug}`}
              className="group mt-10 block p-6 rounded-2xl border border-border bg-background-card hover:border-accent/30 transition-colors"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-foreground-muted">
                Read next
              </p>
              <p className="mt-2 flex items-center justify-between gap-4 font-semibold text-foreground group-hover:text-accent transition-colors">
                {next.title}
                <FiArrowRight className="shrink-0" />
              </p>
            </Link>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
