import Image from "next/image";
import img1 from "../../../public/ChooseUs/unsplash_lP5MCM6nZ5A.png";
import img2 from "../../../public/ChooseUs/unsplash_dphM2U1xq0U (1).png";
import img3 from "../../../public/ChooseUs/unsplash_CLMpC9UhyTo.png";
import img4 from "../../../public/ChooseUs/unsplash_-GFCYhoRe48.png";
import img5 from "../../../public/ChooseUs/unsplash_tzl1UCXg5Es.png";
import img6 from "../../../public/ChooseUs/unsplash_mmnKI8kMxpc.png";
import Hamburger from "../../../public/ChooseUs/Hamburger (1).png";
import Wine from "../../../public/ChooseUs/Wine.png";
import Cookie from "../../../public/ChooseUs/Cookie.png";

const feature = { src: img1, alt: "Freshly made tacos" };
const tiles = [
  { src: img2, alt: "Classic sesame seed burger" },
  { src: img3, alt: "Crispy fried chicken with dip" },
  { src: img4, alt: "Cheeseburger with melted cheese" },
  { src: img5, alt: "Burger served with fries" },
];
const lastTile = { src: img6, alt: "Grilled salmon with vegetables" };

export default function ChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="flex flex-col justify-between gap-10 text-white lg:flex-row lg:items-center lg:gap-16"
    >
      <div className="grid w-full max-w-[640px] grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-6">
        <div className="group relative col-span-2 aspect-[2/1] overflow-hidden rounded-xl sm:row-span-2 sm:aspect-auto">
          <Image
            src={feature.src}
            alt={feature.alt}
            fill
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        </div>

        {tiles.map((tile) => (
          <div
            key={tile.alt}
            className="group relative aspect-square overflow-hidden rounded-xl"
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="(max-width: 1024px) 33vw, 200px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
            />
          </div>
        ))}

        <div className="group relative col-span-2 aspect-[2/1] overflow-hidden rounded-xl sm:col-span-1 sm:aspect-square">
          <Image
            src={lastTile.src}
            alt={lastTile.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 200px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        </div>
      </div>

      <div className="max-w-lg text-center lg:text-left">
        <p className="mb-2 font-greatVibes text-[32px] font-normal text-[#FF9F0D]">
          Why choose us
        </p>
        <h2
          id="why-heading"
          className="text-3xl font-bold leading-tight md:text-5xl lg:text-[48px] lg:leading-snug"
        >
          <span className="text-[#FF9F0D]">Ex</span>traordinary taste and
          Experienced
        </h2>
        <p className="mt-4 pb-9 text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Id aliquam
          laboriosam labore quidem sed ipsum consequuntur ratione, officiis in
          est aut repellat voluptates distinctio dolorem quod fugit deserunt
          corrupti excepturi? Voluptate rerum mollitia perspiciatis nobis, saepe
          doloribus impedit minus sint?
        </p>
        <div className="flex justify-center gap-6 pb-10 lg:justify-start">
          <div className="flex h-[100px] w-[102px] items-center justify-center bg-[#FF9F0D]">
            <Image src={Hamburger} alt="Burgers" width={56} height={56} />
          </div>
          <div className="flex h-[100px] w-[102px] items-center justify-center bg-[#FF9F0D]">
            <Image src={Wine} alt="Drinks" width={56} height={56} />
          </div>
          <div className="flex h-[100px] w-[102px] items-center justify-center bg-[#FF9F0D]">
            <Image src={Cookie} alt="Desserts" width={56} height={56} />
          </div>
        </div>
        <div className="mx-auto flex h-[93px] w-full max-w-[355px] items-center justify-around rounded-md bg-white lg:mx-0">
          <p className="text-[48px] font-bold text-[#FF9F0D]">30+</p>
          <p className="text-[24px] font-bold text-[#1E1E1E]">
            Years of <br />
            Experience
          </p>
        </div>
      </div>
    </section>
  );
}
