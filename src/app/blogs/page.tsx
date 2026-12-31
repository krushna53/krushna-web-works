import type { Metadata } from "next";
import { Lightbulb } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CircleGraphic from "@/components/ui/CircleGraphic";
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
        graphic={<CircleGraphic icon={Lightbulb} label="Journal illustration" />}
      />

      <section className="pb-16">
        <Container>
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-primary-50 bg-white lg:grid-cols-2">
            <PlaceholderGraphic
              icon={featured.icon}
              label="Featured article illustration"
              variant="dark"
              className="h-64 w-full rounded-none lg:h-full"
            />
            <div className="flex flex-col justify-center gap-3 p-8">
              <Eyebrow>Featured Article</Eyebrow>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-500">{featured.excerpt}</p>
              <Button href={`/blogs/${featured.slug}`} className="mt-2 w-fit">
                Read the article
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <BlogGallery />
        </Container>
      </section>

      <Container className="pb-20">
        <CtaBanner
          eyebrow="Need Expert Advice?"
          title="Have a technical challenge? Let's talk."
          description="Whether it's a new project, ongoing support or expert advice, we're here to help you build better digital experiences."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
