import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

import { Footer, Nav, shell } from "../../chrome";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — Libernet`,
    description: post.desc,
  };
}

/** Prose styling for MDX output, since the posts are plain markdown. */
const components = {
  h1: (props: React.ComponentProps<"h1">) => (
    <h1
      className="font-display mt-10 mb-4 text-[1.9rem] leading-[1.2] tracking-[-0.015em] first:mt-0"
      {...props}
    />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="font-display mt-10 mb-3 text-[1.4rem] leading-[1.25] tracking-[-0.01em]"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 className="mt-8 mb-2 text-[1.1rem] font-medium" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mb-5 leading-[1.75] text-black/70" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mb-5 ml-5 list-disc space-y-2 text-black/70" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="mb-5 ml-5 list-decimal space-y-2 text-black/70" {...props} />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a
      className="text-lb-accent underline underline-offset-2 hover:opacity-80"
      {...props}
    />
  ),
  code: (props: React.ComponentProps<"code">) => (
    <code
      className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[0.9em]"
      {...props}
    />
  ),
  pre: (props: React.ComponentProps<"pre">) => (
    <pre
      className="mb-5 overflow-x-auto rounded-xl border border-black/8 bg-black/[0.03] p-4 text-[0.85rem]"
      {...props}
    />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="border-l-lb-violet mb-5 border-l-2 pl-4 text-black/60 italic"
      {...props}
    />
  ),
};

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <>
      <Nav />

      <article className={`${shell} pt-10 pb-20`}>
        <div className="mx-auto max-w-[720px]">
          <Link
            href="/blog"
            className="mb-8 inline-block text-[0.82rem] font-medium text-black/50 no-underline transition-colors hover:text-black"
          >
            ← Back to blog
          </Link>

          <time className="mb-3 block text-[0.78rem] text-black/40">
            {formatDate(post.date)}
          </time>
          <h1 className="font-display mb-10 text-[clamp(2rem,3.6vw,2.8rem)] leading-[1.12] tracking-[-0.015em]">
            {post.title}
          </h1>

          <MDXRemote
            source={post.content}
            components={components}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm, remarkMath],
                rehypePlugins: [rehypeKatex],
              },
            }}
          />
        </div>
      </article>

      <Footer />
    </>
  );
}
