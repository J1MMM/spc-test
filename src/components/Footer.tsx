import Link from "next/link";
import Image from "next/image";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandX,
} from "@tabler/icons-react";

export default function Footer() {
  return (
    <footer className="md:text-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="footerGrid"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="white"
                strokeWidth="0.3"
              />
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
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <Image
                src="/seal.svg"
                alt="City of San Pablo Logo"
                width={64}
                height={64}
              />
              <span className="ml-2 text-2xl font-bold">City of San Pablo</span>
            </div>
            <p className="text-emerald-200 mb-4 text-sm leading-relaxed">
              The all-in-one platform for pet groomers. Simplify your business
              operations and focus on what you love most.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors">
                <IconBrandFacebook className="w-6 h-6 text-white" />
              </div>
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors">
                <IconBrandX className="w-6 h-6 text-white" />
              </div>
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors">
                <IconBrandInstagram className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              City Government links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#pricing"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Integrations
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  API
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Mobile App
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">GOVERNMENT LINKS</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="https://op-proper.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Office of the President
                </Link>
              </li>
              <li>
                <Link
                  href="https://main.ovp.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Office of the Vice President
                </Link>
              </li>
              <li>
                <Link
                  href="http://www.senate.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Senate of the Philippines
                </Link>
              </li>
              <li>
                <Link
                  href="http://www.congress.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  House of Representatives
                </Link>
              </li>
              <li>
                <Link
                  href="http://sc.judiciary.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Supreme Court
                </Link>
              </li>
              <li>
                <Link
                  href="http://ca.judiciary.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Court of Appeals
                </Link>
              </li>
              <li>
                <Link
                  href="http://sb.judiciary.gov.ph/"
                  className="text-emerald-200 hover:text-primary-400 transition-colors"
                >
                  Sandiganbayan
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">ABOUT GOVPH</h3>
            <p className="text-sm mb-4">
              {" "}
              Learn more about the Philippine government, its structure, how
              government works and the people behind it.
            </p>
            <div>
              <h3 className="text-white font-semibold mb-4">GOVPH</h3>
              <ul className="space-y-2 text-sm grid grid-cols-2">
                <li>
                  <Link
                    href="#"
                    className="text-emerald-200 hover:text-primary-400 transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-emerald-200 hover:text-primary-400 transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-emerald-200 hover:text-primary-400 transition-colors"
                  >
                    Community
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-emerald-200 hover:text-primary-400 transition-colors"
                  >
                    Status
                  </Link>
                </li>
                <li>
                  <Link
                    href="#faq"
                    className="text-emerald-200 hover:text-primary-400 transition-colors"
                  >
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Bottom Bar */}
        <div className="border-t border-emerald-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-emerald-200 text-sm">
            &copy; {new Date().getFullYear()} City Government of San Pablo City
            | All Rights Reserved{" "}
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="privacy-policy"
              className="text-emerald-200 hover:text-primary-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="terms-of-service"
              className="text-emerald-200 hover:text-primary-400 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="cookie-policy"
              className="text-emerald-200 hover:text-primary-400 transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
