import Image from "next/image";
import type { StaticImageData } from "next/image";
import { getInitials } from "@/lib/format";

export type TestimonialData = {
  quote: string;
  name: string;
  role: string;
  avatar?: string | StaticImageData;
  rating?: number;
};

type TestimonialCardProps = {
  testimonial: TestimonialData;
};

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const rating = Math.max(0, Math.min(5, testimonial.rating ?? 5));

  return (
    <figure className="w-full max-w-[800px] rounded-2xl bg-white p-8 text-center shadow-xl">
      <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full ring-4 ring-[#FF9F0D]/30">
        {testimonial.avatar ? (
          <Image
            src={testimonial.avatar}
            alt={`Portrait of ${testimonial.name}`}
            width={96}
            height={96}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#FF9F0D]/10 text-2xl font-bold text-[#FF9F0D]">
            {getInitials(testimonial.name)}
          </div>
        )}
      </div>

      <span aria-hidden className="block text-5xl leading-none text-[#FF9F0D]">
        &ldquo;
      </span>

      <blockquote className="mx-auto mt-2 max-w-[650px] text-base text-[#4F4F4F] sm:text-lg">
        {testimonial.quote}
      </blockquote>

      <div
        className="mt-4 flex justify-center gap-1 text-lg text-[#FF9F0D]"
        aria-label={`Rated ${rating} out of 5`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            aria-hidden
            className={index < rating ? "" : "text-gray-300"}
          >
            &#9733;
          </span>
        ))}
      </div>

      <figcaption className="mt-3">
        <p className="text-xl font-bold text-[#333333]">{testimonial.name}</p>
        <p className="text-sm text-[#828282]">{testimonial.role}</p>
      </figcaption>
    </figure>
  );
}
