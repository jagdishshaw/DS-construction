"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { blogArticles, blogCategories } from "@/data/blog";

export default function BlogExplorer() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const featuredArticle = blogArticles.find((a) => a.featured) ?? blogArticles[0];

  const filteredArticles = useMemo(() => {
    return blogArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Search & Filter */}
      <div className="bg-light-bg rounded-2xl p-6 border border-navy/5 space-y-5">
        <div className="relative max-w-xl">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles on civil work, mechanical tips, decoration..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm text-dark-text"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-navy text-white shadow-sm"
                  : "bg-white text-muted hover:text-navy border border-navy/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Article (when showing All with no search) */}
      {selectedCategory === "All" && !search.trim() && featuredArticle && (
        <Link
          href={`/blog/${featuredArticle.slug}`}
          className="group grid lg:grid-cols-2 bg-white rounded-2xl overflow-hidden border border-navy/10 shadow-sm hover:shadow-xl transition-all"
        >
          <div className="h-64 lg:h-auto overflow-hidden bg-navy">
            <img
              src={featuredArticle.image}
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                Featured
              </span>
              <span className="text-xs font-semibold text-navy/70">
                {featuredArticle.category}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy group-hover:text-orange transition-colors mb-3">
              {featuredArticle.title}
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-5">
              {featuredArticle.excerpt}
            </p>
            <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-navy/5">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <Calendar size={14} /> {featuredArticle.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={14} /> {featuredArticle.readingTime}
                </span>
              </div>
              <span className="text-orange font-semibold inline-flex items-center gap-1">
                Read Article <ArrowRight size={14} />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="text-center py-12 bg-light-bg rounded-2xl border border-navy/5">
          <p className="text-navy font-semibold mb-1">No matching articles found</p>
          <p className="text-sm text-muted">
            Try clearing your search or selecting a different category.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-navy/10 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-48 overflow-hidden bg-navy relative">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-navy text-lg group-hover:text-orange transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted pt-3 border-t border-navy/5">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} /> {article.readingTime}
                  </span>
                  <span className="text-orange font-semibold inline-flex items-center gap-1">
                    Read More <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
