import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { blogArticles } from "@/data/blog";
import { company } from "@/data/company";
import Footer from "@/components/Footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: `${article.title} | D.S. Construction Blog`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = blogArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const whatsappUrl = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    `Hello! I just read "${article.title}" and would like to discuss a project.`
  )}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: company.name,
    },
    publisher: {
      "@type": "Organization",
      name: company.name,
    },
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16 bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-navy mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Blog & Resources
          </Link>

          <div className="mb-6">
            <span className="inline-block bg-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <User size={15} className="text-orange" />
                {company.name}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={15} className="text-orange" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} className="text-orange" />
                {article.readingTime}
              </span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden mb-8 bg-navy max-h-[420px]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5 text-dark-text leading-relaxed text-base">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 bg-navy text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold mb-1">
                Planning a Construction or Renovation Project?
              </h2>
              <p className="text-white/75 text-sm">
                Speak with D.S. Construction in Jamshedpur for a site inspection
                and estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/#contact"
                className="bg-orange hover:bg-orange-dark text-white px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Get a Free Quote <ArrowRight size={15} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        <section className="bg-light-bg py-14 border-t border-navy/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-6">
              Related Articles
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="bg-white rounded-2xl p-5 border border-navy/5 hover:shadow-md transition-shadow"
                >
                  <span className="text-xs font-semibold text-orange">
                    {rel.category}
                  </span>
                  <h3 className="font-bold text-navy mt-1 mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-muted line-clamp-2">
                    {rel.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
