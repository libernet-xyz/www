import type { Metadata } from "next";
import Link from "next/link";

import { Footer, Nav, gradText, shell } from "../chrome";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — Libernet",
  description: "Updates and articles from the Libernet team.",
};

/** Local images are site-relative, so they need the basePath when set. */
const withBase = (src: string) =>
  src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;

/** Treat site-local images as marks/logos rather than photographic covers. */
const isMark = (src: string) => src.startsWith("/");

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Nav />

      <section className={`${shell} pt-10 pb-16`}>
        <div className="mb-12 max-w-[700px]">
          <div className="text-lb-violet mb-3.5 text-[0.72rem] font-medium tracking-[0.12em] uppercase">
            Blog
          </div>
          <h1 className="font-display mb-3.5 text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.12] tracking-[-0.015em]">
            Read More From <span className={gradText}>Our Blog.</span>
          </h1>
          <p className="text-[0.95rem] leading-[1.6] text-black/60">
            Find more details in our articles.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-[0.9rem] text-black/50">
            No posts yet. Add an <code>.mdx</code> file to{" "}
            <code>content/blog/</code> to publish one.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-black/8 bg-white no-underline transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(124,92,255,0.32)] hover:shadow-[0_22px_46px_rgba(124,92,255,0.14)]"
              >
                <div className="aspect-[16/9] w-full bg-[radial-gradient(120%_140%_at_20%_0%,rgba(124,92,255,0.22),transparent_60%),radial-gradient(110%_130%_at_90%_100%,rgba(59,110,246,0.22),transparent_58%),#EEF1F8]">
                  {post.image &&
                    (isMark(post.image) ? (
                      // A logo or icon: centre it rather than cropping.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={withBase(post.image)}
                        alt=""
                        className="h-full w-full object-contain p-10"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ))}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <time className="mb-2 text-[0.74rem] text-black/40">
                    {formatDate(post.date)}
                  </time>
                  <h2 className="mb-2 text-[1.05rem] leading-[1.3] font-medium tracking-[-0.008em]">
                    {post.title}
                  </h2>
                  {post.desc && (
                    <p className="text-[0.85rem] leading-[1.6] text-black/55">
                      {post.desc}
                    </p>
                  )}
                  <span className="text-lb-violet mt-4 text-[0.82rem] font-medium">
                    Read more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}
