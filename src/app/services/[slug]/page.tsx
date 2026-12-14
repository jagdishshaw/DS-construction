import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceFAQAccordion from "@/components/ServiceFAQAccordion";
import { servicesDetail } from "@/data/servicesDetail";
import { company, projects } from "@/data/company";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(servicesDetail).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesDetail[slug];
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesDetail[slug];

  if (!service) {
    notFound();
  }

  const relatedProjects = projects.filter(
    (p) => p.category === service.projectCategory
  );
  const relatedServices = Object.values(servicesDetail).filter(
    (s) => s.slug !== service.slug
  );
  const whatsappUrl = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    `Hello! I would like a free quote for ${service.title}.`
  )}`;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative bg-navy text-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${service.heroImage}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-white/75 hover:text-orange text-sm font-medium mb-6 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to All Services
            </Link>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">
              {service.title}
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mb-8 leading-relaxed">
              {service.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="bg-orange hover:bg-orange-dark text-white px-6 py-3 rounded-xl font-semibold transition-all inline-flex items-center gap-2"
              >
                Get a Free Quote
                <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all inline-flex items-center gap-2"
              >
                <MessageCircle size={18} />
                WhatsApp Enquiry
              </a>
              <a
                href={`tel:${company.contact.phone[0].replace(/\s+/g, "")}`}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold border border-white/15 transition-all inline-flex items-center gap-2"
              >
                <Phone size={18} />
                Call {company.contact.phone[0]}
              </a>
            </div>
          </div>
        </section>

        {/* Overview & Scope */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-orange font-semibold text-sm uppercase tracking-wider">
                Service Overview
              </span>
              <h2 className="text-3xl font-bold text-navy mt-2 mb-5">
                {service.shortTitle} in {company.contact.city}
              </h2>
              <p className="text-muted leading-relaxed mb-8">
                {service.overview}
              </p>

              <h3 className="text-xl font-bold text-navy mb-4">Key Benefits</h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-dark-text">
                    <CheckCircle2 size={18} className="text-orange shrink-0 mt-0.5" />
                    <span className="text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-light-bg rounded-2xl p-6 sm:p-8 border border-navy/5">
              <h3 className="text-xl font-bold text-navy mb-5">
                What Is Included
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.scope.map((item) => (
                  <div
                    key={item}
                    className="bg-white rounded-xl p-4 border border-navy/5 flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-orange shrink-0" />
                    <span className="text-sm font-medium text-navy">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work Process */}
        <section className="py-16 lg:py-24 bg-light-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-orange font-semibold text-sm uppercase tracking-wider">
                How We Work
              </span>
              <h2 className="text-3xl font-bold text-navy mt-2">
                Our Work Process
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-2xl p-6 border border-navy/5 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange text-white font-bold flex items-center justify-center mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-navy mb-2">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Relevant Project Photos */}
        {relatedProjects.length > 0 && (
          <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-orange font-semibold text-sm uppercase tracking-wider">
                    Recent Work
                  </span>
                  <h2 className="text-3xl font-bold text-navy mt-2">
                    {service.projectCategory} Photographs
                  </h2>
                </div>
                <Link
                  href="/#projects"
                  className="text-sm font-semibold text-orange hover:text-orange-dark inline-flex items-center gap-1"
                >
                  View Full Portfolio <ArrowRight size={16} />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="bg-light-bg rounded-2xl overflow-hidden border border-navy/5"
                  >
                    <div className="h-56 overflow-hidden">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-navy mb-1">{proj.title}</h3>
                      <p className="text-sm text-muted">{proj.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        <section className="py-16 lg:py-24 bg-light-bg">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-orange font-semibold text-sm uppercase tracking-wider">
                Common Questions
              </span>
              <h2 className="text-3xl font-bold text-navy mt-2">
                Frequently Asked Questions
              </h2>
            </div>
            <ServiceFAQAccordion faqs={service.faqs} />
          </div>
        </section>

        {/* Related Services */}
        <section className="py-16 bg-white border-t border-navy/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-6">
              Explore Our Other Services
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group bg-light-bg rounded-2xl p-6 border border-navy/5 hover:shadow-md transition-all flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-bold text-navy text-lg group-hover:text-orange transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-muted mt-1">{rel.tagline}</p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="text-orange shrink-0 group-hover:translate-x-1 transition-transform"
                  />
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
