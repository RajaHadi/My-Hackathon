import TestimonialCard, { type TestimonialData } from "@/components/TestimonialCard";
import pic from "../../../public/TostImg/Ellipse 6.png";

const testimonial: TestimonialData = {
  quote:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque diam pellentesque bibendum non dui volutpat fringilla bibendum. Urna, elit augue urna, vitae feugiat pretium donec id elementum. Ultrices mattis sed vitae mus risus.",
  name: "Alamin Hasan",
  role: "Food Specialist",
  avatar: pic,
  rating: 5,
};

export default function Testimonial() {
  return (
    <section aria-labelledby="testimonials-heading" className="text-white">
      <div className="text-center lg:text-left">
        <p className="font-greatVibes text-[32px] font-normal text-[#FF9F0D]">
          Testimonials
        </p>
        <h2 id="testimonials-heading" className="text-4xl font-bold sm:text-5xl">
          What our clients are saying
        </h2>
      </div>

      <div className="flex items-center justify-center pt-10">
        <TestimonialCard testimonial={testimonial} />
      </div>
    </section>
  );
}
