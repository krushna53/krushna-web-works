import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { CLIENTS } from "@/data/site";

export default function ClientsStrip() {
  return (
    <StaggerGroup className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
      {CLIENTS.map((client) => (
        <StaggerItem key={client}>
          <div className="flex h-[84px] items-center justify-center rounded-[14px] border border-line px-2 text-center text-[13px] font-bold text-ink-500 transition-colors duration-200 hover:border-primary-300 hover:text-primary-600">
            {client}
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
