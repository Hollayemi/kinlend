import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { photos, siteConfig } from "@/config/site";
import { formatDate, getPost, posts, readingMinutes, sortedPosts } from "@/content/posts";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { PostBody } from "@/components/resources/PostBody";
import { PostCard } from "@/components/resources/PostCard";
import { ShareBar } from "@/components/resources/ShareBar";
import { FinalCta } from "@/components/sections/FinalCta";

// export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/resources/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: photos[post.cover].src, alt: photos[post.cover].alt }],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/resources/${post.slug}`;
  const related = sortedPosts.filter((p) => p.slug !== post.slug && p.category === post.category).concat(sortedPosts.filter((p) => p.slug !== post.slug && p.category !== post.category)).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    image: photos[post.cover].src,
    mainEntityOfPage: url,
  };

  return (
    <SiteShell>
      <PageHero
        compact
        eyebrow={post.category}
        title={post.title}
        lede={post.excerpt}
        photo={photos[post.cover]}
        crumbs={[{ label: "Resources", href: "/resources" }, { label: post.category }]}
      />

      <article className="bg-white py-14 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-neu-900">{post.author}</p>
              <p className="mt-1 text-sm text-neu-600">{formatDate(post.date)}</p>
              <p className="text-sm text-neu-600">{readingMinutes(post)} min read</p>
              <div className="mt-6 border-t border-neu-200 pt-6">
                <ShareBar title={post.title} url={url} />
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <div className="max-w-[40rem]">
              <PostBody blocks={post.body} />
              <div className="mt-12 border-t border-neu-200 pt-8">
                <Link href="/resources" className="inline-flex items-center gap-2 font-semibold text-neu-900 underline-offset-4 hover:underline">
                  <ArrowLeft className="h-4 w-4" /> All resources
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="bg-neu-100 py-16 lg:py-20">
          <Container>
            <p className="eyebrow text-pri-700">Keep reading</p>
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </SiteShell>
  );
}
