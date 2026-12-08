import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { photos } from "@/config/site";
import { formatDate, readingMinutes, type Post } from "@/content/posts";
import { cn } from "@/lib/cn";
import { Media } from "@/components/ui/Media";

const tag: Record<Post["category"], string> = {
  "How it works": "bg-pri-100 text-pri-800",
  "Money guides": "bg-ter-100 text-ter-800",
  "Stay safe": "bg-acc-100 text-acc-800",
  Community: "bg-sec-100 text-sec-800",
};

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <p className={cn("text-sm text-neu-600", className)}>
      {formatDate(post.date)} · {readingMinutes(post)} min read
    </p>
  );
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link
      href={`/resources/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-neu-200 bg-white transition-shadow hover:shadow-pop",
        featured && "lg:grid lg:grid-cols-12",
      )}
    >
      <div className={cn("relative aspect-[16/10] overflow-hidden bg-neu-900", featured && "lg:col-span-7 lg:aspect-auto lg:min-h-[22rem]")}>
        <Media slot={photos[post.cover]} sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"} imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className={cn("flex flex-1 flex-col p-6 lg:p-7", featured && "lg:col-span-5 lg:justify-center lg:p-10")}>
        <span className={cn("inline-block rounded-md px-2 py-1 text-xs font-semibold", tag[post.category])}>{post.category}</span>
        <h3 className={cn("mt-3 font-bold leading-snug text-neu-900", featured ? "text-2xl lg:text-[1.9rem]" : "text-xl")}>{post.title}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-neu-600">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <PostMeta post={post} />
          <ArrowUpRight aria-hidden className="h-5 w-5 text-neu-900 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
