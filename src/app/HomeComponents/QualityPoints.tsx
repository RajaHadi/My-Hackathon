import StatCard, { type Stat } from "@/components/StatCard";
import Q1 from "../../../public/Quality/Group (1).png";
import Q2 from "../../../public/Quality/Group (2).png";
import Q3 from "../../../public/Quality/Group (3).png";
import Q4 from "../../../public/Quality/Group (4).png";

const stats: Stat[] = [
  { label: "Professional Chefs", value: "420", icon: Q1 },
  { label: "Items Of Food", value: "320", icon: Q2 },
  { label: "Years Of Experience", value: "30+", icon: Q3 },
  { label: "Happy Customers", value: "220", icon: Q4 },
];

export default function QualityPoints() {
  return (
    <section
      aria-label="Restaurant highlights"
      className="flex flex-wrap justify-around gap-6 px-4 text-white"
    >
      {stats.map((stat) => (
        <StatCard key={stat.label} stat={stat} />
      ))}
    </section>
  );
}
