import Hero from "@/components/home/Hero";
import ProcessStrip from "@/components/home/ProcessStrip";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import WorkPreview from "@/components/home/WorkPreview";
import TechStack from "@/components/home/TechStack";
import ClientsSection from "@/components/home/ClientsSection";
import TeamPreview from "@/components/home/TeamPreview";
import Container from "@/components/ui/Container";
import CtaBanner from "@/components/ui/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ProcessStrip />
      <AboutPreview />
      <ServicesPreview />
      <WorkPreview />
      <TechStack />
      <ClientsSection />
      <TeamPreview />
      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Let's work together"
          title="Let's build something meaningful together."
          description="Share your idea with us and let's explore how we can turn it into a real impact."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
