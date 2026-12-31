import type { Metadata } from "next";
import { BulbIcon } from "@/components/ui/icons";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import CtaBanner from "@/components/ui/CtaBanner";
import BlogGallery from "@/components/blog/BlogGallery";
import { getFeaturedPost } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Practical articles, technical perspectives and real-world guidance on Drupal, React, CiviCRM and modern web development.",
};

export default function BlogsPage() {
  const featured = getFeaturedPost();

  return (
    <>
      <PageHero
        eyebrow="The Krushna Web Works Journal"
        title={
          <>
            Ideas, insights &amp;
            <br />
            better digital
            <br />
            experiences.
          </>
        }
        description="Practical articles, technical perspectives and real-world guidance on Drupal, React, CiviCRM and modern web development for SMEs, NGOs and startups."
        actions={<span aria-hidden className="hidden lg:block lg:h-0.5" />}
        graphic={
          <div className="flex w-full items-center justify-center lg:h-[420px]">
            <PlaceholderGraphic
              icon={BulbIcon}
              label="Journal illustration"
              className="aspect-[480/320] w-full max-w-[480px] rounded-[24px]"
            />
          </div>
        }
      />

      <section className="py-14 lg:py-[88px]">
        <Container>
          <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-line bg-white lg:grid-cols-2 dark:bg-ink-800">
            <PlaceholderGraphic
              icon={featured.icon}
              label="Featured article illustration"
              variant="dark"
              className="h-64 w-full lg:h-full"
            />
            <div className="p-8 lg:p-12">
              <Eyebrow>Featured Article</Eyebrow>
              <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px] lg:max-w-[470px]">
                {featured.title}
              </h2>
              <p className="pt-3.5 text-[17px] leading-[27.2px] text-ink-500">{featured.excerpt}</p>
              <Button href={`/blogs/${featured.slug}`} className="mt-[26px] w-fit">
                Read the article
              </Button>
            </div>
          </div>
          <BlogGallery />
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Need Expert Advice?"
          title="Have a technical challenge? Let’s talk."
          description="Whether it’s a new project, ongoing support or expert advice, we’re here to help you build better digital experiences."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
