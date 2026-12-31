"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import BlogCard from "@/components/cards/BlogCard";
import { BLOG_POSTS } from "@/data/blog";

const FILTERS = ["All", "Drupal", "React", "CiviCRM", "Web Development"] as const;
const PAGE_SIZE = 6;

export default function BlogGallery() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const posts = useMemo(() => {
    const nonFeatured = BLOG_POSTS.filter((post) => !post.isFeatured);
    return nonFeatured.filter((post) => {
      const matchesCategory = active === "All" || post.category === active;
      const matchesQuery =
        query.trim() === "" ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const visiblePosts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-xs">
          <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-300" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search articles..."
            className="w-full rounded-full border border-primary-100 bg-white py-2.5 pr-4 pl-10 text-sm text-ink-900 placeholder:text-ink-300 focus:border-primary-400 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = active === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setActive(filter);
                  setPage(1);
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary-600 text-white"
                    : "border border-primary-100 text-ink-500 hover:border-primary-300 hover:text-primary-600"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-sm text-ink-400">
          No articles match your search just yet.
        </p>
      )}

      {totalPages > 1 && (
        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => {
            const pageNumber = index + 1;
            const isActive = page === pageNumber;
            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`flex size-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary-600 text-white"
                    : "border border-primary-100 text-ink-500 hover:border-primary-300"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-primary-100 px-4 py-2 text-sm font-semibold text-ink-500 hover:border-primary-300"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
