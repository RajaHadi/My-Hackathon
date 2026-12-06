import Image from "next/image";
import Navbar from "./Navbar";
import HeroSection from "./HomeComponents/HeroSection";
import AboutUs from "./HomeComponents/AboutUs";
import FoodCategory from "./HomeComponents/FoodCategory";
import ChooseUs from "./HomeComponents/ChooseUs";
import QualityPoints from "./HomeComponents/QualityPoints";
import Chef from "./HomeComponents/Chef";
import Testimonial from "./HomeComponents/Testimonial";
import Blog from "./HomeComponents/Blog";
import Footer from "./HomeComponents/Footer";
import RC from "../../public/Restraind creative Process.png";

export default function Home() {
  return (
    <div id="home" className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-20 px-4 py-20 sm:px-6 lg:gap-24 lg:px-8 lg:py-24">
        <HeroSection />
        <AboutUs />
        <FoodCategory />
        <ChooseUs />
        <QualityPoints />
        <Chef />
        <Testimonial />
        <Image
          src={RC}
          alt="Our creative process"
          className="mx-auto h-auto w-full max-w-5xl"
        />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
