import Container from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import HomeServiceCard from "@/components/home/HomeServiceCard";
import { SERVICES } from "@/data/services";

export default function ServicesPreview() {
  return (
    <section className="py-[88px]">
      <Container className="flex flex-col">
        <Reveal className="max-w-[620px]">
          <p className="text-xs leading-[15px] font-bold tracking-[1.6px] text-primary-600 uppercase">
            Our Services
          </p>
          <h2 className="mt-3 text-[32px] leading-[38px] font-extrabold tracking-[-0.6px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
            End-to-end digital solutions
          </h2>
          <p className="mt-3 text-[17px] leading-[27.2px] text-ink-500">
            From strategy and development to ongoing support, we help you
            create, grow and maintain impactful digital experiences.
          </p>
        </Reveal>

        <StaggerGroup className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <StaggerItem key={service.slug}>
              <HomeServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
