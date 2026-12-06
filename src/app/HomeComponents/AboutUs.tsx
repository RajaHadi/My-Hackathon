import Image from "next/image";
import Link from "next/link";
import Image1 from "../../../public/AboutUsImages/unsplash_fdlZBWIP0aM.png";
import Image2 from "../../../public/AboutUsImages/unsplash_jpkfc5_d-DI.png";
import Image3 from "../../../public/AboutUsImages/unsplash_mAQZ3X_8_l0.png";

export default function AboutUs() {
  return (
    <section
      aria-labelledby="about-heading"
      className="flex flex-col-reverse items-center justify-between gap-10 text-white lg:flex-row lg:gap-16"
    >
      <div className="max-w-lg text-center lg:text-left">
        <h2 className="mb-2 font-greatVibes text-[32px] font-normal text-[#FF9F0D]">
          About us
        </h2>
        <h1
          id="about-heading"
          className="text-3xl font-bold leading-tight md:text-5xl lg:text-[60px] lg:leading-snug"
        >
          <span className="text-[#FF9F0D]">We</span> Create the Best Food Product
        </h1>
        <p className="mt-4 text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae in
          facilis modi iure suscipit sed, praesentium sit repellendus neque
          quidem aspernatur illo ut quas quo laudantium cumque expedita hic
          dolores?
        </p>
        <Link
          href="/Shop"
          className="mt-6 inline-flex items-center rounded-full bg-[#FF9F0D] px-6 py-3 font-semibold text-black transition-all duration-200 ease-out hover:bg-yellow-500 hover:shadow-lg active:scale-95 motion-reduce:transform-none"
        >
          See Menu
        </Link>
      </div>

      <div className="grid w-full max-w-[624px] grid-cols-2 gap-4 lg:gap-6">
        <div className="relative col-span-2 aspect-[2/1] overflow-hidden rounded-xl">
          <Image
            src={Image1}
            alt="A plated signature dish"
            fill
            sizes="(max-width: 1024px) 100vw, 624px"
            className="object-cover transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transform-none"
          />
        </div>
        <div className="relative aspect-[322/194] overflow-hidden rounded-xl">
          <Image
            src={Image2}
            alt="Fresh ingredients"
            fill
            sizes="(max-width: 1024px) 50vw, 312px"
            className="object-cover transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transform-none"
          />
        </div>
        <div className="relative aspect-[322/194] overflow-hidden rounded-xl">
          <Image
            src={Image3}
            alt="Chef preparing a meal"
            fill
            sizes="(max-width: 1024px) 50vw, 312px"
            className="object-cover transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transform-none"
          />
        </div>
      </div>
    </section>
  );
}
