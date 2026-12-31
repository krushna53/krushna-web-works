import type { TeamMember } from "@/data/team";

export default function TeamProfileCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex h-full flex-col rounded-[18px] border border-line bg-white px-[26px] py-[30px] dark:bg-ink-800">
      <div className="flex flex-col items-center">
        <div className="flex size-[150px] items-center justify-center rounded-full bg-gradient-to-br from-primary-100 to-[#c5dff5] text-[40px] leading-[48px] font-extrabold text-primary-600">
          {member.initials}
        </div>
        <span className="-mt-3.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs leading-[15px] font-semibold text-ink-500 dark:bg-ink-800">
          Photo placeholder
        </span>
      </div>
      <h3 className="pt-4 text-[17px] leading-[21px] font-bold text-ink-900">{member.name}</h3>
      <p className="text-[15px] leading-6 font-semibold text-primary-600">{member.role}</p>
      <span aria-hidden className="mt-3.5 h-[3px] w-8 bg-primary-500" />
      <p className="pt-3.5 text-[15px] leading-6 text-ink-500">{member.bio}</p>
    </div>
  );
}
