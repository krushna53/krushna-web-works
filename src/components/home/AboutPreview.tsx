import { Users } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export default function AboutPreview() {
  return (
    <section className="py-[88px]">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
        <Reveal>
          <p className="text-xs font-bold tracking-[1.6px] text-primary-600 uppercase">
            About Krushna Web Works
          </p>
          <h2 className="mt-3 max-w-[360px] text-[32px] leading-[38px] font-extrabold tracking-[-0.6px] text-ink-900 sm:text-[38px] sm:leading-[45px] sm:tracking-[-0.8px]">
            Technology for people and purpose
          </h2>
          <p className="mt-[18px] max-w-[564px] text-[17px] leading-[27px] text-ink-500">
            Krushna Web Works is a software consultancy helping organisations
            turn ambitious ideas into effective digital solutions. We work
            with SMEs, NGOs and startups in the UK, USA and India, combining
            technical expertise with a deep understanding of real-world
            needs.
          </p>
          <div className="mt-7">
            <Button href="/about" variant="secondary" size="lg">
              Learn More About Us
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[564px]">
          <div
            aria-hidden
            className="absolute top-[14%] -left-[10%] h-[55%] w-[21%] rounded-[60px] bg-primary-500"
          />
          <div className="relative flex aspect-[564/400] w-full flex-col items-center justify-center gap-3 rounded-[24px] bg-gradient-to-br from-primary-50 to-primary-100">
            <Users className="size-10 text-primary-400" strokeWidth={1.5} />
            <span className="text-[13px] font-semibold text-primary-400">
              Team photo
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
