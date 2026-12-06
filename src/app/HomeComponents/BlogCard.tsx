import Image from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";

export type BlogPost = {
  title: string;
  date: string;
  excerpt?: string;
  image: string | StaticImageData;
  href?: string;
};

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF9F0D]/40 hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <time className="text-sm font-medium text-[#FF9F0D]">{post.date}</time>
        <h3 className="mt-2 text-lg font-bold text-white lg:text-xl">{post.title}</h3>
        {post.excerpt ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">
            {post.excerpt}
          </p>
        ) : null}
        <Link
          href={post.href ?? "/Blog"}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#FF9F0D] transition-all duration-150 ease-out hover:gap-2"
        >
          Learn More <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
