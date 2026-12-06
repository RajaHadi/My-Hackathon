import Image from "next/image";
import img1 from "../../../public/FoodCategoryImg/unsplash_-lHZUkiWM74.png";
import img2 from "../../../public/FoodCategoryImg/unsplash_dphM2U1xq0U.png";
import img3 from "../../../public/FoodCategoryImg/unsplash_MRHyv-hHxgk.png";
import img4 from "../../../public/FoodCategoryImg/unsplash_q54Oxq44MZs.png";

const categories = [
  { src: img1, alt: "Food category 1" },
  { src: img2, alt: "Food category 2" },
  { src: img3, alt: "Food category 3" },
  { src: img4, alt: "Food category 4" },
];

export default function FoodCategory() {
  return (
    <section
      aria-labelledby="category-heading"
      className="flex flex-col items-center text-white"
    >
      <h2 className="mb-2 font-greatVibes text-[32px] font-normal text-[#FF9F0D]">
        Food Category
      </h2>
      <h1
        id="category-heading"
        className="pb-8 text-center text-3xl font-bold leading-tight md:text-5xl lg:text-[60px] lg:leading-snug"
      >
        <span className="text-[#FF9F0D]">Ch</span>oose Food Items
      </h1>

      <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {categories.map((category) => (
          <div
            key={category.alt}
            className="relative aspect-[306/329] overflow-hidden rounded-xl"
          >
            <Image
              src={category.src}
              alt={category.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transform-none"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
