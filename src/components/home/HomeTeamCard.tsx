import { User } from "lucide-react";
import type { TeamMember } from "@/data/team";

export default function HomeTeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex aspect-[282/230] flex-col items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 transition-all duration-200 ease-out hover:-translate-y-1">
      <User className="size-10 text-primary-400" strokeWidth={1.5} />
      <span className="text-[13px] font-semibold text-primary-400">{member.name}</span>
    </div>
  );
}
