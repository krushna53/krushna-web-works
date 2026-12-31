import type { TeamMember } from "@/data/team";

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-primary-50 bg-white">
      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
        <span className="flex size-16 items-center justify-center rounded-full bg-white text-xl font-extrabold text-primary-600 shadow-sm">
          {member.initials}
        </span>
      </div>
      <div className="flex flex-col gap-2 p-5">
        <div>
          <p className="font-bold text-ink-900">{member.name}</p>
          <p className="text-sm font-semibold text-primary-600">{member.role}</p>
        </div>
        <span className="h-0.5 w-8 bg-primary-200" />
        <p className="text-sm leading-relaxed text-ink-500">{member.bio}</p>
      </div>
    </div>
  );
}
