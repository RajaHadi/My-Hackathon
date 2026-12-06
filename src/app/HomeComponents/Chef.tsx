import ChefCard, { type Chef } from "@/components/ChefCard";
import Chef1 from "../../../public/ChefImg/Chef card.png";
import Chef2 from "../../../public/ChefImg/Card 2.png";
import Chef3 from "../../../public/ChefImg/Chef Card 1.png";
import Chef4 from "../../../public/ChefImg/Chef Card 1 (1).png";

const fallbackChefs: Chef[] = [
  {
    name: "D. Estwood",
    position: "Chief Chef",
    image: Chef1.src,
    showDetails: false,
  },
  {
    name: "D. Scoriesh",
    position: "Assistant Chef",
    image: Chef2.src,
    showDetails: false,
  },
  {
    name: "M. William",
    position: "Advertising Chef",
    image: Chef3.src,
    showDetails: false,
  },
  {
    name: "W. Readfroad",
    position: "Chef",
    image: Chef4.src,
    showDetails: false,
  },
];

async function getChefs(): Promise<Chef[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return fallbackChefs;
  }

  try {
    const { client } = await import("@/sanity/lib/client");
    const { urlFor } = await import("@/sanity/lib/image");
    const data = await client.fetch(
      `*[_type == "chef"] | order(name asc){
        _id, name, position, specialty, experience, image
      }`
    );

    if (!Array.isArray(data) || data.length === 0) {
      return fallbackChefs;
    }

    return data.map((chef: Chef & { image?: unknown }) => ({
      _id: chef._id,
      name: chef.name,
      position: chef.position,
      specialty: chef.specialty,
      experience: chef.experience,
      image: chef.image
        ? urlFor(chef.image as never).width(640).height(800).url()
        : undefined,
      showDetails: true,
    }));
  } catch {
    return fallbackChefs;
  }
}

export default async function Chef() {
  const chefs = await getChefs();

  return (
    <section aria-labelledby="chef-heading" className="flex flex-col items-center text-white">
      <p className="font-greatVibes text-[32px] font-normal text-[#FF9F0D]">Chef</p>
      <h2 id="chef-heading" className="pb-10 text-center text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="text-[#FF9F0D]">Me</span>et Our Chef
      </h2>
      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {chefs.map((chef, index) => (
          <ChefCard key={chef._id ?? `${chef.name}-${index}`} chef={chef} />
        ))}
      </div>
    </section>
  );
}
