"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ZoomIn, ArrowRight } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { projects, projectCategories } from "@/data/company";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  }, []);

  const navigate = useCallback(
    (dir: number) => {
      if (lightboxIndex === null) return;
      const newIndex =
        (lightboxIndex + dir + filteredProjects.length) %
        filteredProjects.length;
      setLightboxIndex(newIndex);
    },
    [lightboxIndex, filteredProjects.length]
  );

  return (
    <section id="projects" className="py-20 lg:py-28 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Our Projects
            </h2>
            <p className="text-muted leading-relaxed">
              Take a look at some of our completed construction, mechanical, and
              decoration projects.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filters */}
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-navy text-white shadow-md"
                    : "bg-white text-muted hover:text-navy hover:bg-white/80 border border-navy/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={(index % 3) * 100}>
              <div
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-navy/5"
                onClick={() => openLightbox(index)}
              >
                {/* Image */}
                <div className="relative h-56 bg-navy overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    width={600}
                    height={400}
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-navy/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-orange rounded-full flex items-center justify-center shadow-lg">
                      <ZoomIn size={20} className="text-white" />
                    </div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[11px] font-semibold bg-light-bg text-navy px-2.5 py-0.5 rounded-full">
                        {project.constructionType}
                      </span>
                      <span className="text-[11px] font-semibold bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full">
                        {project.completionStatus}
                      </span>
                    </div>
                    <h3 className="font-bold text-navy mb-1">{project.title}</h3>
                    <p className="text-muted text-xs mb-1">{project.location}</p>
                    <p className="text-muted text-sm">{project.description}</p>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 w-9 h-9 rounded-xl bg-light-bg hover:bg-orange hover:text-white text-navy flex items-center justify-center transition-colors mt-1"
                    aria-label={`View details for ${project.title}`}
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Before & After Interactive Comparison */}
        <ScrollReveal>
          <div className="mt-14">
            <BeforeAfterSlider
              beforeImage="/images/projects/civil-floor-tiling.jpg"
              afterImage="/images/projects/decoration-ceiling-lights.jpg"
              beforeLabel="Site Tiling & Prep"
              afterLabel="Finished Interior & Ceiling"
              title="Before & After: Interior Renovation Comparison"
            />
          </div>
        </ScrollReveal>

        {/* Lightbox */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center lightbox-overlay"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-4 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-4 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>

            {/* Lightbox Content */}
            <div
              className="max-w-4xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-navy rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative max-h-[70vh] flex items-center justify-center bg-black">
                  <Image
                    src={filteredProjects[lightboxIndex].image}
                    alt={filteredProjects[lightboxIndex].title}
                    className="max-h-[70vh] w-auto object-contain"
                  />
                </div>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-white text-xl font-bold">
                      {filteredProjects[lightboxIndex].title}
                    </h3>
                    <p className="text-white/70 text-sm mt-1">
                      {filteredProjects[lightboxIndex].description}
                    </p>
                  </div>
                  <span className="inline-block shrink-0 bg-orange text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    {filteredProjects[lightboxIndex].category}
                  </span>
                </div>
              </div>
              <div className="text-center mt-3 text-white/60 text-sm">
                {lightboxIndex + 1} / {filteredProjects.length}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
