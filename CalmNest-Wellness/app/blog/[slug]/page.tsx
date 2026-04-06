import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Parse content into sections (## headings + paragraphs)
  const sections = post.content.split("\n\n").map((block) => block.trim()).filter(Boolean);

  const categoryColors: Record<string, string> = {
    Research: "bg-teal-100 text-teal-700",
    Wellbeing: "bg-stone-100 text-stone-600",
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="section py-12 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:underline mb-6"
          >
            ← Back to Blog
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[post.category]}`}>
              {post.category}
            </span>
            <span className="text-xs text-stone-400">{post.readTime}</span>
            <span className="text-xs text-stone-400">·</span>
            <span className="text-xs text-stone-400">{post.date}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-800 leading-snug text-balance">
            {post.title}
          </h1>
          <p className="text-stone-500 mt-4 text-lg leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white">
        <div className="section max-w-3xl">
          <div className="prose-stone flex flex-col gap-5">
            {sections.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="text-xl font-bold text-stone-800 mt-4 first:mt-0"
                  >
                    {block.replace("## ", "")}
                  </h2>
                );
              }

              // Handle **bold** inline text
              const parts = block.split(/(\*\*[^*]+\*\*)/g);
              return (
                <p key={i} className="text-stone-600 leading-relaxed text-[15px]">
                  {parts.map((part, j) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={j} className="font-semibold text-stone-800">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      part
                    )
                  )}
                </p>
              );
            })}
          </div>

          {/* Divider */}
          <div className="border-t border-stone-200 mt-12 pt-8">
            <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-stone-800 mb-1">
                  Want to talk to a professional?
                </p>
                <p className="text-sm text-stone-500">
                  Our team is here to help — book a free 30-minute consultation.
                </p>
              </div>
              <Link href="/book" className="btn-primary shrink-0 text-center">
                Book a Consultation
              </Link>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-10">
            <h3 className="text-base font-semibold text-stone-800 mb-4">More Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {posts
                .filter((p) => p.slug !== post.slug)
                .slice(0, 2)
                .map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group card flex flex-col gap-2 hover:shadow-md transition-shadow duration-200"
                  >
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full self-start ${categoryColors[related.category]}`}>
                      {related.category}
                    </span>
                    <p className="text-sm font-semibold text-stone-800 group-hover:text-teal-700 transition-colors leading-snug">
                      {related.title}
                    </p>
                    <p className="text-xs text-stone-400">{related.date}</p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
