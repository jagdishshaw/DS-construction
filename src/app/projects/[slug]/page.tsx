import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Wrench,
  MessageCircle,
  ArrowRight,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { projects, company } from "@/data/company";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | ${project.category} - D.S. Construction`,
    description: `${project.description} Location: ${project.location}. Executed by D.S. Construction.`,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  const whatsappUrl = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    `Hello! I saw your project "${project.title}" and would like a quote for similar work.`
  )}`;

  const hasBeforeAfter = "beforeImage" in project && "afterImage" in project;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16 bg-white">
        {/* Header */}
        <section className="bg-navy text-white py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-orange mb-5 transition-colors"
            >
              <ArrowLeft size={16} /> Back to All Projects
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
                <MapPin size={14} className="text-orange" />
                {project.location}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-white/80 max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid lg:grid-cols-5 gap-8 items-start">
              <div className="lg:col-span-3 rounded-2xl overflow-hidden bg-navy shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="lg:col-span-2 bg-light-bg rounded-2xl p-6 sm:p-8 border border-navy/10 space-y-5">
                <h2 className="text-xl font-bold text-navy">Project Summary</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Wrench size={16} className="text-orange shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-navy">Category</p>
                      <p className="text-muted">{project.category}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-orange shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-navy">Location</p>
                      <p className="text-muted">{project.location}</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-navy mb-1">Scope of Work</p>
                    <p className="text-muted">{project.scope}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-navy mb-1">Details</p>
                    <p className="text-muted leading-relaxed">{project.details}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-navy/10 space-y-2.5">
                  <Link
                    href="/#contact"
                    className="w-full bg-orange hover:bg-orange-dark text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    Request Similar Quote <ArrowRight size={16} />
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle size={15} /> WhatsApp
                    </a>
                    <a
                      href={`tel:${company.contact.phone[0].replace(/\s+/g, "")}`}
                      className="bg-navy hover:bg-navy-light text-white py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5"
                    >
                      <Phone size={15} /> Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {hasBeforeAfter && (
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                beforeLabel="Work in Progress"
                afterLabel="Completed Finish"
                title="Before & After Comparison"
              />
            )}
          </div>
        </section>

        {/* Other Projects */}
        <section className="py-14 bg-light-bg border-t border-navy/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-6">
              More Completed Projects
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {otherProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-navy/5 hover:shadow-md transition-all"
                >
                  <div className="h-44 overflow-hidden bg-navy">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-orange">
                      {p.category}
                    </span>
                    <h3 className="font-bold text-navy mt-1">{p.title}</h3>
                  </div>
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
