import Link from "next/link";
import Image from "next/image";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandX,
} from "@tabler/icons-react";

type FooterLink = {
  href: string;
  label: string;
};

type FooterSectionProps = {
  title: string;
  links?: FooterLink[];
  children?: React.ReactNode;
};

const FooterSection = ({ title, links, children }: FooterSectionProps) => (
  <div className="flex flex-col items-center md:items-start">
    <h3 className="text-white font-semibold mb-4">{title}</h3>
    {links && (
      <ul className="space-y-2 text-sm text-center md:text-left">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-emerald-200 hover:text-primary-400 transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    )}
    {children}
  </div>
);

const SocialIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors">
    {children}
  </div>
);

export default function Footer() {
  const cityLinks: FooterLink[] = [
    { href: "/", label: "Home" },
    { href: "#pricing", label: "Pricing" },
    { href: "#", label: "Integrations" },
    { href: "#", label: "API" },
    { href: "#", label: "Mobile App" },
  ];

  const govLinks: FooterLink[] = [
    { href: "https://op-proper.gov.ph/", label: "Office of the President" },
    { href: "https://main.ovp.gov.ph/", label: "Office of the Vice President" },
    { href: "http://www.senate.gov.ph/", label: "Senate of the Philippines" },
    { href: "http://www.congress.gov.ph/", label: "House of Representatives" },
    { href: "http://sc.judiciary.gov.ph/", label: "Supreme Court" },
    { href: "http://ca.judiciary.gov.ph/", label: "Court of Appeals" },
    { href: "http://sb.judiciary.gov.ph/", label: "Sandiganbayan" },
  ];

  const govphLinks: FooterLink[] = [
    { href: "#", label: "Help Center" },
    { href: "#", label: "Contact Us" },
    { href: "#", label: "Community" },
    { href: "#", label: "Status" },
    { href: "#faq", label: "FAQs" },
  ];

  return (
    <footer className="text-center md:text-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="footerGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="white" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#footerGrid)" />
        </svg>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-16 h-16 bg-primary-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-10 w-12 h-12 bg-primary-300 rounded-full blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <div className="flex items-center mb-4">
              <Image src="/seal.png" alt="City of San Pablo Logo" width={64} height={64} />
              <span className="ml-2 text-2xl font-bold">City of San Pablo</span>
            </div>
            <p className="text-emerald-200 mb-4 text-sm leading-relaxed text-center md:text-left">
              The all-in-one platform for pet groomers. Simplify your business
              operations and focus on what you love most.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <SocialIcon><IconBrandFacebook className="w-6 h-6 text-white" /></SocialIcon>
              <SocialIcon><IconBrandX className="w-6 h-6 text-white" /></SocialIcon>
              <SocialIcon><IconBrandInstagram className="w-6 h-6 text-white" /></SocialIcon>
            </div>
          </div>

          {/* Sections */}
          <FooterSection title="City Government links" links={cityLinks} />
          <FooterSection title="Government Links" links={govLinks} />
          <FooterSection title="About GOVPH">
            <p className="text-sm mb-4 text-center md:text-left">
              Learn more about the Philippine government, its structure, how
              government works and the people behind it.
            </p>
            <FooterSection title="GOVPH" links={govphLinks} />
          </FooterSection>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-emerald-200 text-sm">
            &copy; {new Date().getFullYear()} City Government of San Pablo City | All Rights Reserved
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-sm">
            <Link href="/privacy-policy" className="text-emerald-200 hover:text-primary-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-emerald-200 hover:text-primary-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="text-emerald-200 hover:text-primary-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
