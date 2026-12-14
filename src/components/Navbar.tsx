"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { company } from "@/data/company";

const navLinks = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "About Us", href: "/#about", section: "about" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Our Team", href: "/#team", section: "team" },
  { label: "Blog", href: "/blog", section: "blog" },
  { label: "Client Portal", href: "/portal", section: "portal" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (pathname !== "/") return;

      const sections = ["home", "about", "services", "projects", "team", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
          return;
        }
      }
      router.push(href);
      return;
    }
    router.push(href);
  };

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.href === "/blog") return pathname.startsWith("/blog");
    if (link.href === "/portal") return pathname.startsWith("/portal") || pathname.startsWith("/admin");
    if (link.section === "services" && pathname.startsWith("/services")) return true;
    return pathname === "/" && activeSection === link.section;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy shadow-lg shadow-navy/10"
          : "bg-navy/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-orange rounded-lg flex items-center justify-center font-bold text-white text-sm group-hover:scale-105 transition-transform">
              DS
            </div>
            <span className="text-white font-bold text-lg hidden sm:block">
              {company.shortName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isLinkActive(link)
                    ? "text-orange bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${company.contact.phone[0].replace(/\s+/g, "")}`}
              className="hidden xl:flex items-center gap-1.5 text-white/80 hover:text-white text-sm transition-colors"
            >
              <Phone size={14} />
              <span>{company.contact.phone[0]}</span>
            </a>
            <button
              onClick={() => handleNavClick("/#contact")}
              className="hidden sm:block bg-orange hover:bg-orange-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-orange/25 active:scale-95"
            >
              Get a Free Quote
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[32rem] border-t border-white/10" : "max-h-0"
        }`}
      >
        <div className="px-4 py-3 space-y-1 bg-navy">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isLinkActive(link)
                  ? "text-orange bg-white/10"
                  : "text-white/80 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("/#contact")}
            className="block w-full bg-orange hover:bg-orange-dark text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors mt-2 text-center"
          >
            Get a Free Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
