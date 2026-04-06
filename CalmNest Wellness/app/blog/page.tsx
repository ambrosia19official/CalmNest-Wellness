import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Evidence-based articles on mental health, mindfulness, and wellbeing from the CalmNest Wellness team.",
};

const categoryColors: Record<string, string> = {
  Research: "bg-teal-100 text-teal-700",
  Wellbeing: "bg-stone-100 text-stone-600",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="section py-14 sm:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            The CalmNest Blog
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4 text-balance">
            Insights on Mental Health & Wellbeing
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto text-lg leading-relaxed">
            Evidence-based articles written by our clinical team — to inform,
            not to prescribe.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="section flex flex-col gap-12">

          {/* Featured Post */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid grid-cols-1 md:grid-cols-5 gap-8 bg-teal-50 border border-teal-100 rounded-2xl p-8 hover:shadow-md transition-shadow duration-200"
          >
            <div className="md:col-span-3 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[featured.category]}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs text-stone-400">{featured.readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-stone-800 group-hover:text-teal-700 transition-colors duration-200 text-balance leading-snug mb-3">
                  {featured.title}
                </h2>
                <p className="text-stone-500 leading-relaxed text-sm">
                  {featured.excerpt}
                </p>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-stone-400">{featured.date}</span>
                <span className="text-xs font-semibold text-teal-600 group-hover:underline">
                  Read article →
                </span>
              </div>
            </div>

            {/* Decorative Panel */}
            <div className="md:col-span-2 bg-teal-100 rounded-xl min-h-[140px] flex items-center justify-center text-5xl">
              🧠
            </div>
          </Link>

          {/* Rest of Posts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group card flex flex-col gap-4 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[post.category]}`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-stone-400">{post.readTime}</span>
                </div>
                <h2 className="text-base font-semibold text-stone-800 group-hover:text-teal-700 transition-colors duration-200 leading-snug text-balance">
                  {post.title}
                </h2>
                <p className="text-sm text-stone-500 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-stone-100">
                  <span className="text-xs text-stone-400">{post.date}</span>
                  <span className="text-xs font-semibold text-teal-600 group-hover:underline">
                    Read →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
