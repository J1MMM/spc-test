import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button"
import { ArrowRight, Menu } from "lucide-react"

export default function Header() {
  return (
      <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-5xl px-4">
        <div className="bg-white rounded-full shadow-xl border border-gray-100 px-6 py-3 flex items-center justify-between">
          <Link href="#" className="flex items-center justify-center" prefetch={false}>
            <Image src="/seal.svg" alt="City of San Pablo Logo" width={48} height={48} />
            <span className="ml-2 text-2xl font-bold text-gray-900">City of San Pablo</span>
          </Link>
          <nav className="hidden lg:flex gap-6 items-center">
            <Link
              href="/"
              className="text-sm font-medium hover:text-primary-600 transition-colors text-gray-600"
              prefetch={false}
            >
              Home
            </Link>
            <Link
              href="#faq"
              className="text-sm font-medium hover:text-primary-600 transition-colors text-gray-600"
              prefetch={false}
            >
              FAQs
            </Link>
            <Link
              href="#"
              className="text-sm font-medium hover:text-primary-600 transition-colors text-gray-600"
              prefetch={false}
            >
              Contact Us
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button className="text-sm bg-primary text-white hover:bg-primary-700 rounded-full px-4 py-2 font-medium shadow-lg">
              Get Started for Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <Button variant="ghost" className="lg:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </header>
  );
};
