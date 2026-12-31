import Link from "next/link";
import type { BlogPost } from "@/data/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  const Icon = post.icon;

  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-primary-50 bg-white transition-shadow hover:shadow-lg hover:shadow-primary-900/5"
    >
      <div className="flex h-40 flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-50 to-primary-100 text-primary-500">
        <Icon className="size-7" strokeWidth={1.5} />
        <span className="text-xs font-medium text-primary-400">Article illustration</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="text-xs font-bold tracking-[0.1em] text-primary-600 uppercase">
          {post.category}
        </p>
        <h3 className="font-bold text-ink-900">{post.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-ink-500">{post.excerpt}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600">
          Read the article
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
