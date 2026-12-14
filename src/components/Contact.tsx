"use client";
import { useState, FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  User,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { company, services } from "@/data/company";
import { getSupabaseClient } from "@/lib/supabase";

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
}

const initialFormData: FormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  location: "",
  details: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [savedToDb, setSavedToDb] = useState(false);
  const [dbError, setDbError] = useState("");
  const [savingDb, setSavingDb] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, "").slice(-10))) {
      newErrors.phone = "Enter a valid 10-digit Indian phone number";
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.service) newErrors.service = "Please select a service";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = `🏗️ *New Project Enquiry*\n\n👤 Name: ${formData.name}\n📞 Phone: ${formData.phone}\n📧 Email: ${formData.email || "Not provided"}\n🔧 Service: ${formData.service}\n📍 Location: ${formData.location || "Not specified"}\n\n📝 Details:\n${formData.details || "No additional details"}`;

    const url = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  const handleDatabaseSubmit = async () => {
    setDbError("");
    if (!validate()) return;

    const supabase = getSupabaseClient();
    if (!supabase) {
      setDbError(
        "Database enquiry storage is not configured yet. Please use Send Enquiry via WhatsApp."
      );
      return;
    }

    setSavingDb(true);
    const { error } = await supabase.from("enquiries").insert({
      full_name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || null,
      service: formData.service,
      location: formData.location.trim() || null,
      details: formData.details.trim() || null,
      status: "New",
    });
    setSavingDb(false);

    if (error) {
      setDbError("Could not save enquiry to database. Please send via WhatsApp.");
      return;
    }

    setSavedToDb(true);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-20 lg:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-green-50 rounded-2xl p-10 border border-green-200">
            <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-navy mb-3">
              {savedToDb ? "Enquiry Saved Successfully!" : "Enquiry Sent on WhatsApp!"}
            </h3>
            <p className="text-muted mb-6">
              Thank you for your interest. Our team will review your enquiry and
              get back to you soon.
            </p>
            <button
              onClick={() => {
                setFormData(initialFormData);
                setSavedToDb(false);
                setDbError("");
                setSubmitted(false);
              }}
              className="bg-navy hover:bg-navy-light text-white px-6 py-3 rounded-xl font-semibold transition-colors active:scale-95"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-orange font-semibold text-sm tracking-wider uppercase">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Contact Us
            </h2>
            <p className="text-muted leading-relaxed">
              Ready to start your project? Contact us for a free consultation
              and quotation.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <ScrollReveal className="lg:col-span-2">
            <div className="space-y-5">
              <div className="bg-light-bg rounded-2xl p-6 border border-navy/5">
                <div className="flex items-center gap-3 mb-4">
                  <User size={18} className="text-orange" />
                  <span className="font-semibold text-navy">
                    {company.contact.person}
                  </span>
                </div>

                <div className="space-y-3">
                  {company.contact.phone.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\D/g, "")}`}
                      className="flex items-center gap-3 text-muted hover:text-navy transition-colors group"
                    >
                      <Phone
                        size={16}
                        className="text-orange group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm">{ph}</span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${company.contact.email}`}
                    className="flex items-center gap-3 text-muted hover:text-navy transition-colors group"
                  >
                    <Mail
                      size={16}
                      className="text-orange group-hover:scale-110 transition-transform"
                    />
                    <span className="text-sm break-all">{company.contact.email}</span>
                  </a>

                  <div className="flex items-start gap-3 text-muted">
                    <MapPin size={16} className="text-orange shrink-0 mt-0.5" />
                    <span className="text-sm">{company.contact.fullAddress}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${company.contact.phone[0].replace(/\s+/g, "")}`}
                  className="bg-navy hover:bg-navy-light text-white rounded-xl p-4 text-center transition-colors active:scale-95"
                >
                  <Phone size={20} className="mx-auto mb-1.5" />
                  <span className="text-xs font-semibold block">Call {company.contact.phone[0]}</span>
                </a>
                <a
                  href={`https://wa.me/${company.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-4 text-center transition-colors active:scale-95"
                >
                  <MessageCircle size={20} className="mx-auto mb-1.5" />
                  <span className="text-xs font-semibold block">WhatsApp</span>
                </a>
              </div>

              <a
                href={`mailto:${company.contact.email}`}
                className="block bg-orange hover:bg-orange-dark text-white rounded-xl p-4 text-center transition-colors active:scale-95"
              >
                <Mail size={20} className="mx-auto mb-1.5" />
                <span className="text-xs font-semibold">Email Us</span>
              </a>

              {/* Google Maps Location */}
              <div className="bg-light-bg rounded-2xl overflow-hidden border border-navy/5">
                <iframe
                  title="D.S. Construction Location Map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(company.contact.address)}&output=embed`}
                  className="w-full h-52 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-3 flex items-center justify-between text-xs">
                  <span className="text-muted font-medium">
                    {company.contact.city}, {company.contact.state}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.contact.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange font-semibold hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal className="lg:col-span-3" delay={100}>
            <form
              onSubmit={handleWhatsAppSubmit}
              className="bg-light-bg rounded-2xl p-6 sm:p-8 border border-navy/5"
            >
              <h3 className="text-xl font-bold text-navy mb-6">
                Send Us Your Requirements
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-all text-sm ${
                      errors.name
                        ? "border-red-400 focus:ring-2 focus:ring-red-200"
                        : "border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-all text-sm ${
                      errors.phone
                        ? "border-red-400 focus:ring-2 focus:ring-red-200"
                        : "border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-all text-sm ${
                      errors.email
                        ? "border-red-400 focus:ring-2 focus:ring-red-200"
                        : "border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    Service Required *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-all text-sm bg-white ${
                      errors.service
                        ? "border-red-400 focus:ring-2 focus:ring-red-200"
                        : "border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20"
                    }`}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Project Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, Area or Address"
                  className="w-full px-4 py-2.5 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-sm"
                />
              </div>

              {/* Details */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-navy mb-1.5">
                  Project Details
                </label>
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your project requirements..."
                  className="w-full px-4 py-2.5 rounded-xl border border-navy/15 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-sm resize-none"
                />
              </div>

              {dbError && (
                <p className="text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs mb-4">
                  {dbError}
                </p>
              )}

              {/* Submit */}
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="w-full bg-orange hover:bg-orange-dark text-white py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-orange/25 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleDatabaseSubmit}
                  disabled={savingDb}
                  className="w-full bg-navy hover:bg-navy-light disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <CheckCircle size={18} />
                  {savingDb ? "Saving..." : "Submit Website Enquiry"}
                </button>
              </div>

              <p className="text-xs text-muted text-center mt-3">
                Your enquiry will be sent directly to our WhatsApp for quick response.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
