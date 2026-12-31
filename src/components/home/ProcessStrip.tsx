import Container from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_PROCESS } from "@/data/site";

export default function ProcessStrip() {
  return (
    <div className="relative z-10 -mt-14">
      <Container>
        <Reveal
          y={32}
          className="grid grid-cols-1 divide-y divide-line rounded-[20px] border border-line bg-white shadow-[0_24px_50px_rgba(16,42,67,0.08)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:bg-ink-800"
        >
          {HOME_PROCESS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center p-[30px] text-center">
              <Icon className="size-8 text-primary-600" strokeWidth={1.6} />
              <div className="pt-3">
                <p className="pb-1 text-[17px] leading-[21px] font-bold text-ink-900">{title}</p>
                <p className="text-[13px] leading-[19.5px] text-ink-500">{description}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </div>
  );
}
