import ScrollReveal from "@/components/ui/ScrollReveal";
import ServiceFAQAccordion from "@/components/ServiceFAQAccordion";
import type { ServiceFAQ } from "@/data/servicesDetail";

const homeFaqs: ServiceFAQ[] = [
  {
    question: "What services does D.S. Construction provide?",
    answer:
      "We provide three core services in Jamshedpur and surrounding areas: Civil Construction Work (building, structural work, renovation, tiling, and repair), Mechanical Work (industrial installation, fabrication, drilling, and maintenance), and Decoration Work (wall coverings, painting, grid ceilings, and interior finishing).",
  },
  {
    question: "How can I request a free quotation or site inspection?",
    answer:
      "You can fill out the enquiry form in the Contact Us section, use our Cost Calculator to get an approximate figure, or click the WhatsApp Us / Call Now buttons to speak directly with our team.",
  },
  {
    question: "Do you handle both commercial/industrial sites and residential premises?",
    answer:
      "Yes. Our team executes civil, mechanical, and interior decoration work for offices, industrial sites, commercial buildings, and residential rooms.",
  },
  {
    question: "How does your Cost Calculator work?",
    answer:
      "Enter your project area in square feet, choose the work category (Civil, Mechanical, or Decoration), and enter the quoted rate per square foot. It automatically calculates an approximate estimate in Indian Rupees (₹).",
  },
  {
    question: "Can clients track ongoing project progress online?",
    answer:
      "Yes. Authorized clients can sign in to the Client Portal to view project stages, progress updates, site photographs, and project documents.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Questions & Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted leading-relaxed">
              Clear answers about our civil, mechanical, and decoration services.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <ServiceFAQAccordion faqs={homeFaqs} />
        </ScrollReveal>
      </div>
    </section>
  );
}
