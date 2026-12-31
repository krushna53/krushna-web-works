import SmartLink from "@/components/ui/SmartLink";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { BlogPost } from "@/data/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <SmartLink href={`/blogs/${post.slug}`} className="group block h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_-18px_rgba(16,42,67,0.22)] dark:bg-ink-800">
        <PlaceholderGraphic icon={post.icon} label="Article illustration" className="h-[190px]" />
        <div className="flex flex-1 flex-col p-[22px]">
          <p className="text-xs leading-[15px] font-bold tracking-[1.6px] text-primary-600 uppercase">
            {post.category}
          </p>
          <h3 className="pt-3 text-[17px] leading-[21px] font-bold text-ink-900">{post.title}</h3>
          <p className="pt-2 text-[15px] leading-6 text-ink-500">{post.excerpt}</p>
          <span className="inline-flex items-center gap-1.5 pt-3.5 text-sm leading-[17px] font-bold text-primary-600">
            Read the article
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </SmartLink>
  );
}
