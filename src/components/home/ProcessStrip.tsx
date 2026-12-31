import Container from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_PROCESS } from "@/data/site";

export default function ProcessStrip() {
  return (
    <div className="relative z-10 -mt-14">
      <Container>
        <Reveal
          y={32}
          className="grid grid-cols-1 divide-y divide-line rounded-[20px] border border-line bg-white shadow-[0_20px_40px_-20px_rgba(16,42,67,0.15)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:bg-ink-800"
        >
          {HOME_PROCESS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-start gap-3 p-[30px]">
              <Icon className="size-8 text-primary-600" strokeWidth={1.6} />
              <div className="flex flex-col gap-1">
                <p className="text-[17px] font-bold text-ink-900">{title}</p>
                <p className="text-[13px] leading-[20px] text-ink-500">{description}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </div>
  );
}
