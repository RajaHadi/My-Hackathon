import Image from "next/image";
import Link from "next/link";
import HeaderHero from "../../../public/HeaderHeroImage/Image.png";

export default function HeroSection() {
  return (
    <section className="flex flex-col-reverse items-center justify-between gap-10 text-white lg:flex-row">
      <div className="max-w-lg text-center lg:text-left">
        <p className="font-greatVibes text-[32px] font-normal text-[#FF9F0D]">
          Its Quick &amp; Charming!
        </p>
        <h1 className="text-3xl font-bold leading-tight md:text-5xl lg:text-[60px] lg:leading-snug">
          <span className="text-[#FF9F0D]">Th</span>e Art of Speed Food Quality
        </h1>
        <p className="mt-4 text-gray-400">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veniam sed
          phasellus dictum neque.
        </p>
        <Link
          href="/Shop"
          className="mt-6 inline-flex items-center rounded-full bg-[#FF9F0D] px-6 py-3 font-semibold text-black transition-all duration-200 ease-out hover:bg-yellow-500 hover:shadow-lg active:scale-95 motion-reduce:transform-none"
        >
          See Menu
        </Link>
      </div>

      <div className="relative mt-10 lg:mt-0">
        <Image
          src={HeaderHero}
          height={670}
          width={700}
          alt="Featured dish on a plate"
          priority
          className="mx-auto h-auto w-[250px] rounded-full sm:w-[300px] md:w-[500px] lg:mx-0 lg:w-[624px]"
        />
      </div>
    </section>
  );
}
