import { ArrowUpRight, Clock, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function BlogsSection() {
  return (
    <section
      id="blogs"
      className="relative z-20 mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-10"
    >
      <div className="section-divider mb-6" />
      <SectionHeading title="Blogs" />

      <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {portfolioData.blogs.map((blog) => (
          <article
            key={blog.id}
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#1d293a] bg-[#1b203e] transition-all duration-300 hover:-translate-y-1 hover:border-[#464c6a]"
          >
            <div>
              <div className="flex h-40 items-center justify-between bg-gradient-to-br from-[#1a1443] via-[#101123] to-[#0a0d37] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#16f2b3]/30 bg-[#0d1224] text-[#16f2b3]">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-pink-500/40 bg-pink-500/10 px-3 py-1 font-mono text-xs text-pink-300">
                  {blog.tag}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-[#16f2b3]">
                  <span>{blog.publishedAt}</span>
                  <span className="flex items-center gap-1 text-slate-300">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {blog.readingTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-medium text-white transition-colors group-hover:text-violet-400 sm:text-xl">
                  {blog.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#d3d8e8]">
                  {blog.description}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <a
                href={blog.url}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#16f2b3] transition hover:text-pink-400"
              >
                Read Notes
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
