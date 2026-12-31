import { UserRound } from "lucide-react";
import type { TeamMember } from "@/data/team";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-white dark:bg-ink-800">
      <PlaceholderGraphic icon={UserRound} label="Photo" className="h-[220px]" />
      <div className="flex flex-col items-center px-4 pt-4 pb-4 text-center">
        <p className="text-[15px] leading-[18px] font-bold text-ink-900">{member.name}</p>
        <p className="text-[13px] leading-[19.5px] text-ink-500">{member.role}</p>
      </div>
    </div>
  );
}
