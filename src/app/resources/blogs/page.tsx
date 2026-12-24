import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export const metadata = {
  title: "Blogs — GNOSIS Global",
  description:
    "Perspectives on institutional strategy, faculty development programs, IPR culture, and international academic partnerships.",
};

const BLOG_TOPICS = [
  {
    category: "International Partnerships",
    title: "Designing Department-Wise Global Immersions That Deliver Real Academic Outcomes",
    excerpt:
      "Why 7-day to 1-month international cohorts work best when tailored to Engineering, Management, Health Sciences, and Nursing syllabi rather than generic campus tours.",
  },
  {
    category: "Faculty Development",
    title: "Why Training the Faculty Multiplies Innovation Impact Across Every Cohort",
    excerpt:
      "A practical blueprint for running 1–5 day Faculty Development Programmes that turn educators into long-term mentors for prototyping, IPR, and student startups.",
  },
  {
    category: "R&D & IPR Cells",
    title: "Building a Patent Culture Inside Colleges Aligned to NAAC Criterion III",
    excerpt:
      "Key lessons from coordinating IPR cells across 24 institutes — from disclosure workflows and GI filings to state-council reporting.",
  },
  {
    category: "Schools & K–12",
    title: "Taking School Innovators From First Idea to Working Prototype",
    excerpt:
      "How structured innovation labs help Classes 8–12 students prepare for national platforms like INSPIRE and Bharath Ideathon while gaining career clarity.",
  },
];

export default function BlogsPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Resources &bull; Blogs
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
            Insights &amp; Perspectives
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
            Articles and practical guides on institutional strategy, faculty
            development, innovation ecosystems, and global academic alliances.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {BLOG_TOPICS.map((post) => (
              <article
                key={post.title}
                className="bg-white border-2 border-[#E8DFC5] hover:border-[#C9A227] rounded-2xl p-7 flex flex-col justify-between transition-colors shadow-xs"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] border border-[#DFD1A7] mb-4">
                    <BookOpen className="w-3.5 h-3.5 text-[#C9A227]" />
                    {post.category}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#1E1B16] mb-3 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F2EBD9] flex items-center justify-between text-xs font-semibold text-[#9A7414]">
                  <span>Coming Soon</span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 hover:text-[#7C5B0C]"
                  >
                    Discuss this topic <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
