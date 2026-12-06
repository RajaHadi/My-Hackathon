import Image from "next/image";
import { getInitials } from "@/lib/format";

export type Chef = {
  _id?: string;
  name: string;
  position?: string;
  specialty?: string;
  experience?: number;
  image?: string;
  /** Overlay name/role on top of the image. Disable for images that already contain a caption. */
  showDetails?: boolean;
};

type ChefCardProps = {
  chef: Chef;
};

export default function ChefCard({ chef }: ChefCardProps) {
  const showDetails = chef.showDetails ?? false;

  return (
    <article className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF9F0D]/50 hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative aspect-[312/391] w-full overflow-hidden">
        {chef.image ? (
          <Image
            src={chef.image}
            alt={chef.name ? `Portrait of ${chef.name}` : "Our chef"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900 text-4xl font-bold text-[#FF9F0D]">
            {getInitials(chef.name)}
          </div>
        )}

        {showDetails ? (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-lg font-bold text-white">{chef.name}</h3>
              {chef.position ? (
                <p className="text-sm font-medium text-[#FF9F0D]">
                  {chef.position}
                </p>
              ) : null}
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-300">
                {chef.specialty ? <span>{chef.specialty}</span> : null}
                {typeof chef.experience === "number" ? (
                  <span>{chef.experience}+ yrs experience</span>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </article>
  );
}
