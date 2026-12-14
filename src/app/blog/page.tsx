import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog & Resource Center | D.S. Construction Jamshedpur",
  description:
    "Practical construction tips, civil engineering guides, mechanical work insights, interior decoration ideas, and worksite safety articles from D.S. Construction.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-navy text-white py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-orange font-semibold text-sm uppercase tracking-wider">
              Knowledge & Guides
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold mt-2 mb-4">
              Blog & Resource Center
            </h1>
            <p className="text-white/75 max-w-2xl leading-relaxed">
              Practical guides on civil construction, mechanical work, interior
              decoration, renovation planning, and worksite safety.
            </p>
          </div>
        </section>

        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BlogExplorer />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
