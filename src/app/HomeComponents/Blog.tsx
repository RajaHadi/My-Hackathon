import BlogCard, { type BlogPost } from "./BlogCard";
import B1 from "../../../public/Image Placeholder.png";
import B2 from "../../../public/Image Placeholder (2).png";
import B3 from "../../../public/Image Placeholder (3).png";

const posts: BlogPost[] = [
  {
    title: "10 Reasons To Do A Digital Detox Challenge",
    date: "Feb 14, 2022",
    excerpt:
      "At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
    image: B1,
  },
  {
    title: "Traditional Soft Pretzels with Sweet Beer Cheese",
    date: "Feb 14, 2022",
    excerpt:
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.",
    image: B2,
  },
  {
    title: "The Ultimate Hangover Burger: Egg in a Hole Burger",
    date: "Feb 14, 2022",
    excerpt:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.",
    image: B3,
  },
];

export default function Blog() {
  return (
    <section aria-labelledby="blog-heading" className="flex flex-col items-center gap-6 text-white">
      <p className="font-greatVibes text-[32px] text-[#FF9F0D]">Blog Post</p>
      <h2
        id="blog-heading"
        className="text-center text-[32px] font-bold sm:text-[48px]"
      >
        <span className="text-[#FF9F0D]">La</span>test News and Blog
      </h2>

      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.title} post={post} />
        ))}
      </div>
    </section>
  );
}
