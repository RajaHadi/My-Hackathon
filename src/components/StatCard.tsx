import Image from "next/image";
import type { StaticImageData } from "next/image";

export type Stat = {
  label: string;
  value: string;
  icon: string | StaticImageData;
};

type StatCardProps = {
  stat: Stat;
};

export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative mb-2 h-24 w-24">
        <Image
          src={stat.icon}
          alt=""
          aria-hidden
          fill
          sizes="96px"
          className="object-contain"
        />
      </div>
      <p className="text-lg font-bold sm:text-xl">{stat.label}</p>
      <p className="text-3xl font-bold text-[#FF9F0D] sm:text-4xl">{stat.value}</p>
    </div>
  );
}
