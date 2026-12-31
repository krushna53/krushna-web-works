import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ArrowLink from "@/components/ui/ArrowLink";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import SectionIntro from "@/components/ui/SectionIntro";
import BlogCard from "@/components/cards/BlogCard";
import CtaBanner from "@/components/ui/CtaBanner";
import { BLOG_POSTS, getBlogPostBySlug, getRelatedPosts } from "@/data/blog";

const TABLE_ID = "drupal-vs-headless-cms-at-a-glance";
const HEADING =
  "scroll-mt-28 pt-10 text-[24px] leading-[30px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[28px] sm:leading-[34px]";
const BODY = "pt-5 text-base leading-relaxed text-[#3b4d60] dark:text-ink-700 sm:text-[17px] sm:leading-[29.75px]";
const CELL = "border-b border-line px-4 py-3.5 align-top";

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
  const HeroIcon = post.heroIcon ?? post.icon;

  const contents = [
    ...post.sections.map((section) => ({
      id: slugify(section.heading),
      label: section.heading,
    })),
    ...(post.comparisonTable ? [{ id: TABLE_ID, label: "Drupal vs Headless CMS" }] : []),
    { id: "related-articles", label: "Related articles" },
  ];

  return (
    <>
      <Container className="pt-7">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blogs", href: "/blogs" },
            { label: post.breadcrumb ?? post.title },
          ]}
        />
      </Container>

      <Container className="grid grid-cols-1 gap-12 pt-8 pb-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
        <article>
          <span className="inline-flex rounded-full border border-line px-3 py-1.5 text-xs leading-[15px] font-bold text-ink-500 uppercase">
            Sample Article
          </span>
          <h1 className="pt-3.5 text-[34px] leading-[1.08] font-extrabold tracking-[-1px] text-ink-900 sm:text-[48px] sm:leading-[52px] sm:tracking-[-1.2px]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3.5 pt-3.5">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary-200 text-sm leading-[17px] font-bold text-primary-600">
              {post.authorInitials}
            </span>
            <p className="text-[13px] leading-5 text-ink-500">
              <strong className="font-bold text-ink-900">{post.author}</strong> · {post.date} ·{" "}
              {post.readTime}
            </p>
            <Badge>{post.category}</Badge>
          </div>

          <PlaceholderGraphic
            icon={HeroIcon}
            label="Article hero illustration"
            variant="dark"
            className="mt-7 h-[220px] rounded-[20px] sm:h-[340px]"
          />

          {post.intro.map((paragraph) => (
            <p key={paragraph} className={BODY}>
              {paragraph}
            </p>
          ))}

          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 id={slugify(section.heading)} className={HEADING}>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={BODY}>
                  {paragraph}
                </p>
              ))}
              {section.quote && (
                <blockquote className="mt-8 flex gap-4 rounded-[14px] border-l-4 border-primary-600 bg-primary-50 px-6 py-7 sm:px-8">
                  <span
                    aria-hidden
                    className="h-12 w-[21px] shrink-0 text-[48px] leading-[48px] font-extrabold text-primary-500"
                  >
                    “
                  </span>
                  <p className="text-lg leading-7 font-bold text-ink-900 sm:text-[21px] sm:leading-[31.9px]">
                    {section.quote}
                  </p>
                </blockquote>
              )}
            </section>
          ))}

          {post.comparisonTable && (
            <section>
              <h2 id={TABLE_ID} className={HEADING}>
                Drupal vs Headless CMS at a glance
              </h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed border-collapse border border-line text-left text-sm leading-[17px] text-ink-500">
                  <colgroup>
                    <col className="w-[20.9%]" />
                    <col className="w-[38.9%]" />
                    <col />
                  </colgroup>
                  <thead className="bg-primary-200 text-[13px] leading-4 text-ink-900">
                    <tr>
                      {["Aspect", "Drupal (Traditional CMS)", "Headless CMS"].map((label) => (
                        <th key={label} scope="col" className="px-4 py-3.5 font-bold">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {post.comparisonTable.map((row) => (
                      <tr key={row.aspect}>
                        <th scope="row" className={`${CELL} font-bold text-ink-700`}>
                          {row.aspect}
                        </th>
                        <td className={CELL}>{row.drupal}</td>
                        <td className={CELL}>{row.headless}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </article>

        <aside>
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <nav aria-labelledby="on-this-page" className="rounded-[18px] bg-primary-50 p-[26px]">
              <p id="on-this-page" className="text-[15px] leading-[18px] font-bold text-ink-900">
                On this page
              </p>
              <ul className="pt-3.5">
                {contents.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`block border-l-2 py-[9px] pl-3.5 text-sm leading-[17px] transition-colors ${
                        index === 0
                          ? "border-primary-600 font-bold text-primary-600"
                          : "border-line text-ink-500 hover:text-primary-600"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-[18px] bg-primary-50 p-7">
              <Eyebrow>Need expert advice?</Eyebrow>
              <h3 className="pt-3 text-[21px] leading-[25px] font-bold text-ink-900">
                Get CMS consultancy for your next project
              </h3>
              <p className="pt-2.5 pb-5 text-[15px] leading-6 text-ink-500">
                We help you choose, implement and scale the right CMS for your business goals.
              </p>
              <Button href="/contact">Talk to our team</Button>
            </div>
          </div>
        </aside>
      </Container>

      <section id="related-articles" className="scroll-mt-20 pt-10 pb-14 lg:pb-[88px]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionIntro eyebrow="Keep Reading" title="Related articles" />
            <ArrowLink href="/blogs">View all blogs</ArrowLink>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-11 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedPost) => (
              <BlogCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Need expert advice?"
          title="Let’s build a better digital experience."
          description="Get expert advice on the right CMS for your business."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
