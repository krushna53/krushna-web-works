import Container from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { TECHNOLOGIES } from "@/data/site";

export default function TechStack() {
  const techs = TECHNOLOGIES.slice(0, 4);

  return (
    <section className="py-[88px]">
      <Container className="flex flex-col">
        <Reveal className="max-w-[620px]">
          <p className="text-xs leading-[15px] font-bold tracking-[1.6px] text-primary-600 uppercase">
            Technology
          </p>
          <h2 className="mt-3 text-[32px] leading-[38px] font-extrabold tracking-[-0.6px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
            Modern tools for lasting solutions
          </h2>
          <p className="mt-3 text-[17px] leading-[27.2px] text-ink-500">
            We use proven open technologies to build secure, scalable and
            future-ready solutions.
          </p>
        </Reveal>

        <StaggerGroup className="mt-11 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {techs.map(({ icon: Icon, name }) => (
            <StaggerItem key={name}>
              <div className="flex h-[84px] items-center justify-center gap-3 rounded-2xl border border-line px-6 transition-colors duration-200 hover:border-primary-300">
                <Icon className="size-[26px] shrink-0 text-primary-600" strokeWidth={1.75} />
                <p className="text-[18px] font-bold text-ink-900">{name}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
