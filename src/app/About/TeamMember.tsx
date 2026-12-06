import TeamMemberCard, { type TeamMember } from "@/components/TeamMemberCard";
import Chef1 from "../../../public/ChefImg/Chef card.png";
import Chef2 from "../../../public/ChefImg/Card 2.png";
import Chef3 from "../../../public/ChefImg/Chef Card 1.png";
import Chef4 from "../../../public/ChefImg/Chef Card 1 (1).png";

const members: TeamMember[] = [
  { name: "D. Estwood", role: "Chief Chef", image: Chef1 },
  { name: "D. Scoriesh", role: "Assistant Chef", image: Chef2 },
  { name: "M. William", role: "Advertising Chef", image: Chef3 },
  { name: "W. Readfroad", role: "Chef", image: Chef4 },
];

export default function TeamMember() {
  return (
    <section aria-labelledby="team-heading" className="bg-[#FF9F0D] py-12">
      <div className="mb-8 px-4 text-center">
        <h2 id="team-heading" className="text-4xl font-bold text-white sm:text-[48px]">
          Team Member
        </h2>
        <p className="mt-2 text-base font-normal text-white">
          Our professional team is here to provide the best service for you.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 px-4">
        {members.map((member) => (
          <TeamMemberCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}
