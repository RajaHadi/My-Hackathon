import Image from "next/image";
import type { StaticImageData } from "next/image";
import { getInitials } from "@/lib/format";

export type TeamMember = {
  name: string;
  role: string;
  image?: string | StaticImageData;
};

type TeamMemberCardProps = {
  member: TeamMember;
};

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <article className="group w-full max-w-[260px] overflow-hidden rounded-2xl shadow-md transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative aspect-[312/391] w-full overflow-hidden bg-white">
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="260px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-[#FF9F0D]">
            {getInitials(member.name)}
          </div>
        )}
      </div>
    </article>
  );
}
