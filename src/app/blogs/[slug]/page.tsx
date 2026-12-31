import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import BlogCard from "@/components/cards/BlogCard";
import CtaBanner from "@/components/ui/CtaBanner";
import { BLOG_POSTS, getBlogPostBySlug, getRelatedPosts } from "@/data/blog";

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);
  const Icon = post.icon;

  return (
    <>
      <section className="pt-6">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blogs", href: "/blogs" },
              { label: post.title },
            ]}
          />
        </Container>
      </section>

      <section className="pb-16">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <article className="flex flex-col gap-8 pt-6">
            <div className="flex flex-col gap-4">
              <Badge tone="neutral" className="w-fit">
                Sample Article
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-ink-500">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                  {post.authorInitials}
                </span>
                <span className="font-semibold text-ink-900">{post.author}</span>
                <span>·</span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
                <Badge tone="primary">{post.category}</Badge>
              </div>
            </div>

            <PlaceholderGraphic
              icon={Icon}
              label="Article hero illustration"
              variant="dark"
              className="h-72 w-full"
            />

            <div className="flex flex-col gap-5 text-base leading-relaxed text-ink-600">
              {post.intro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {post.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-4">
                <h2
                  id={slugify(section.heading)}
                  className="scroll-mt-28 text-2xl font-extrabold text-ink-900"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-base leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
                {section.quote && (
                  <blockquote className="border-l-4 border-primary-500 bg-primary-50/70 px-6 py-5 text-lg font-semibold text-ink-900">
                    &ldquo;{section.quote}&rdquo;
                  </blockquote>
                )}
              </div>
            ))}

            {post.comparisonTable && (
              <div className="flex flex-col gap-4">
                <h2
                  id="drupal-vs-headless-cms-at-a-glance"
                  className="scroll-mt-28 text-2xl font-extrabold text-ink-900"
                >
                  Drupal vs Headless CMS at a glance
                </h2>
                <div className="overflow-x-auto rounded-xl border border-primary-100">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-primary-50/70">
                        <th className="px-4 py-3 font-bold text-ink-900">Aspect</th>
                        <th className="px-4 py-3 font-bold text-ink-900">
                          Drupal (Traditional CMS)
                        </th>
                        <th className="px-4 py-3 font-bold text-ink-900">Headless CMS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {post.comparisonTable.map((row) => (
                        <tr key={row.aspect} className="border-t border-primary-50">
                          <td className="px-4 py-3 font-semibold text-ink-900">{row.aspect}</td>
                          <td className="px-4 py-3 text-ink-500">{row.drupal}</td>
                          <td className="px-4 py-3 text-ink-500">{row.headless}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </article>

          <aside className="flex flex-col gap-6">
            <div className="sticky top-24 flex flex-col gap-6">
              <div className="rounded-2xl bg-primary-50/70 p-6">
                <p className="text-xs font-bold tracking-[0.1em] text-primary-600 uppercase">
                  On this page
                </p>
                <ul className="mt-4 flex flex-col gap-3 border-l-2 border-primary-200 pl-4 text-sm">
                  {post.sections.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        href={`#${slugify(section.heading)}`}
                        className={
                          index === 0
                            ? "font-semibold text-primary-600"
                            : "text-ink-500 hover:text-primary-600"
                        }
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  {post.comparisonTable && (
                    <li>
                      <a
                        href="#drupal-vs-headless-cms-at-a-glance"
                        className="text-ink-500 hover:text-primary-600"
                      >
                        Drupal vs Headless CMS
                      </a>
                    </li>
                  )}
                  <li>
                    <a href="#related-articles" className="text-ink-500 hover:text-primary-600">
                      Related articles
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-primary-600 p-6 text-white">
                <p className="text-xs font-bold tracking-[0.1em] text-primary-100 uppercase">
                  Need Expert Advice?
                </p>
                <h3 className="mt-2 text-lg font-bold">
                  Get CMS consultancy for your next project
                </h3>
                <p className="mt-2 text-sm text-primary-50/90">
                  We help you choose, implement and scale the right CMS for
                  your business goals.
                </p>
                <Button href="/contact" variant="ghost-dark" className="mt-4 w-fit">
                  Talk to our team
                </Button>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <section id="related-articles" className="pb-16">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.1em] text-primary-600 uppercase">
                Keep Reading
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
                Related articles
              </h2>
            </div>
            <Link href="/blogs" className="text-sm font-semibold text-primary-600">
              View all blogs →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((relatedPost) => (
              <BlogCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </Container>
      </section>

      <Container className="pb-20">
        <CtaBanner
          eyebrow="Need Expert Advice?"
          title="Let's build a better digital experience."
          description="Get expert advice on the right approach for your business."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
