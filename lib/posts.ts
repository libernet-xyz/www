import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

export type PostMeta = {
  /** URL segment, e.g. "hello-world". Defaults to the filename. */
  slug: string;
  title: string;
  /** ISO date string, e.g. "2025-10-17". */
  date: string;
  /** Short summary shown on the blog index. */
  desc?: string;
  /** Optional cover image URL. */
  image?: string;
};

export type Post = PostMeta & { content: string };

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

function readPostFile(filename: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  const fallbackSlug = filename.replace(/\.mdx?$/, "");

  return {
    slug: typeof data.slug === "string" ? data.slug : fallbackSlug,
    title: typeof data.title === "string" ? data.title : fallbackSlug,
    date: typeof data.date === "string" ? data.date : "",
    desc: typeof data.desc === "string" ? data.desc : undefined,
    image: typeof data.image === "string" ? data.image : undefined,
    content,
  };
}

/** Every post, newest first. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((name) => /\.mdx?$/.test(name))
    .map(readPostFile)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

/** Formats a post date for display, falling back to the raw string. */
export function formatDate(date: string): string {
  if (!date) return "";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
