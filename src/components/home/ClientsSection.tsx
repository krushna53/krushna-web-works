import Container from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import ClientsStrip from "@/components/sections/ClientsStrip";

export default function ClientsSection() {
  return (
    <section className="py-[88px]">
      <Container className="flex flex-col">
        <Reveal className="max-w-[706px]">
          <p className="text-xs font-bold tracking-[1.6px] text-primary-600 uppercase">
            Our Clients
          </p>
          <h2 className="mt-3 text-[32px] leading-[38px] font-extrabold tracking-[-0.6px] text-ink-900 sm:text-[38px] sm:leading-[45px] sm:tracking-[-0.8px]">
            Organisations we&apos;re proud to work with
          </h2>
        </Reveal>

        <div className="mt-11">
          <ClientsStrip />
        </div>
      </Container>
    </section>
  );
}
