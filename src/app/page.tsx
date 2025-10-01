"use client"
import { MapPin } from "lucide-react"

import HomeCarousel from "@/components/home/HomeCarousel";
import DateTime from "@/components/home/DateTime";
// import CalendarSection from "@/components/home/CalendarSection";
// import OrdinanceCard from "@/components/home/OrdinanceCard";
import NewsCard from "@/components/home/NewsCard";
// import EventsCard from "@/components/home/EventsCard";
import { news } from "@/data/news"
import Image from "next/image";
import ServiceCard from "@/components/home/ServiceCard";
import { servicesData } from "@/data/service";
import StructuredData from "@/components/StructuredData";

// const ordinances = [
//   {
//     title: "Ordinance No. 2025-012",
//     description: "Enhanced Traffic Management System",
//     date: "September 15, 2025",
//     status: "Active"
//   },
//   {
//     title: "Ordinance No. 2025-011",
//     description: "Environmental Protection Guidelines",
//     date: "September 10, 2025",
//     status: "Active"
//   },
//   {
//     title: "Ordinance No. 2025-010",
//     description: "Business Operating Hours Regulation",
//     date: "September 5, 2025",
//     status: "Active"
//   }
// ];

// const upcomingEvents = [
//   {
//     date: "2025-09-25",
//     title: "City Council Meeting",
//     time: "9:00 AM",
//     location: "City Hall"
//   },
//   {
//     date: "2025-09-28",
//     title: "Community Health Fair",
//     time: "8:00 AM",
//     location: "Central Plaza"
//   },
//   {
//     date: "2025-10-02",
//     title: "Youth Development Program",
//     time: "2:00 PM",
//     location: "Community Center"
//   },
//   {
//     date: "2025-10-15",
//     title: "Seven Lakes Festival",
//     time: "6:00 AM",
//     location: "Various Venues"
//   }
// ];

// app/page.tsx or pages/index.tsx
import { Metadata } from 'next'

// SEO Metadata Configuration
export const metadata: Metadata = {
  title: 'San Pablo City - Official Government Website | Laguna, Philippines',
  description: 'Official website of San Pablo City Government, Laguna, Philippines. Access city services, news, ordinances, events, and eGov services. Your gateway to efficient local government services.',
  keywords: [
    'San Pablo City',
    'San Pablo Laguna',
    'San Pablo City Government',
    'San Pablo City Hall',
    'Laguna Philippines',
    'City of Seven Lakes',
    'eGov Philippines',
    'San Pablo services',
    'San Pablo news',
    'San Pablo ordinances',
    'San Pablo events',
    'local government Philippines'
  ],
  authors: [{ name: 'San Pablo City Government' }],
  creator: 'San Pablo City Government',
  publisher: 'San Pablo City Government',
  
  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: 'https://sanpablocity.gov.ph',
    siteName: 'San Pablo City Government',
    title: 'San Pablo City - Official Government Website',
    description: 'Official website of San Pablo City Government, Laguna, Philippines. Access city services, news, and eGov services online.',
    images: [
      {
        url: 'https://sanpablocity.gov.ph/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'San Pablo City Government',
        type: 'image/jpeg',
      }
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'San Pablo City - Official Government Website',
    description: 'Official website of San Pablo City Government, Laguna, Philippines. Access city services, news, and eGov services.',
    images: ['https://sanpablocity.gov.ph/twitter-image.jpg'],
    creator: '@SanPabloCity', // Replace with actual Twitter handle if available
  },
  
  // Verification (add your verification codes)
  verification: {
    google: 'your-google-verification-code',
    // other: {
    //   'msvalidate.01': 'your-bing-verification-code',
    // }
  },
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Alternate languages (if multilingual support is added)
  alternates: {
    canonical: 'https://sanpablocity.gov.ph',
    languages: {
      'en-PH': 'https://sanpablocity.gov.ph',
      'fil-PH': 'https://sanpablocity.gov.ph/fil',
    },
  },
  
  // Category
  category: 'Government',
  
  // Additional metadata
  other: {
    'geo.region': 'PH-LAG',
    'geo.placename': 'San Pablo City',
    'geo.position': '14.0683;121.3256', // Approximate coordinates
  },
}


export default function HomePage() {

  const sortedNews = [...news].sort((a, b) => {
    const dateA = new Date(a.date); // a.date is mm-dd-yyyy
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });


  return (
    <>
      <StructuredData />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
        {/* Hero Section with semantic HTML */}
        <section
          className="w-full mb-16"
          aria-label="San Pablo City Hero Banner"
        >
          <div className="text-center -mt-8">
            <HomeCarousel />
          </div>
        </section>

        {/* Quick Info with ARIA labels */}
        <section
          className="py-6 px-4"
          aria-label="Quick Information"
        >
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
            <DateTime />
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20">
              <div className="flex items-center space-x-3">
                <MapPin className="w-6 h-6 text-emerald-600" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-emerald-900">City of San Pablo</div>
                  <div className="text-sm text-emerald-600">Laguna, Philippines</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* News Section with semantic HTML */}
        <section
          id="news"
          className="py-20 bg-gradient-to-r from-emerald-50 to-white"
          aria-labelledby="news-heading"
        >
          <div className="max-w-7xl mx-auto px-4">
            <header className="text-center mb-16">
              <h2 id="news-heading" className="text-4xl font-bold text-emerald-900 mb-4">
                News & Updates
              </h2>
              <p className="text-xl text-emerald-600">
                Stay informed with the latest developments and initiatives
              </p>
            </header>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedNews.slice(0, 3).map((n, i) => (
                <article key={i}>
                  <NewsCard {...n} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* eGov Integration Section */}
        <section
          id="services"
          className="py-20 bg-gradient-to-b from-white to-emerald-50/30"
          aria-labelledby="services-heading"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-white rounded-lg p-2">
                      <Image
                        src="/egov.svg"
                        alt="eGov PH Logo - Electronic Government Philippines"
                        width={128}
                        height={128}
                        priority
                      />
                    </div>
                    <p className="text-emerald-100 text-sm">Powered by DICT</p>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">eGov PH Services</h3>
                  <p className="text-emerald-50 text-lg mb-6">
                    Access integrated government services in one convenient platform. Complete transactions anytime, anywhere with our digital government partner.
                  </p>
                  <ul className="flex flex-wrap gap-4 mb-6" role="list">
                    <li className="flex items-center gap-2 text-emerald-50">
                      <div className="w-2 h-2 bg-emerald-300 rounded-full" aria-hidden="true"></div>
                      <span className="text-sm">One-Stop Shop</span>
                    </li>
                    <li className="flex items-center gap-2 text-emerald-50">
                      <div className="w-2 h-2 bg-emerald-300 rounded-full" aria-hidden="true"></div>
                      <span className="text-sm">Secure Transactions</span>
                    </li>
                    <li className="flex items-center gap-2 text-emerald-50">
                      <div className="w-2 h-2 bg-emerald-300 rounded-full" aria-hidden="true"></div>
                      <span className="text-sm">24/7 Access</span>
                    </li>
                  </ul>
                  <nav className="flex flex-col sm:flex-row gap-3 mt-8" aria-label="eGov Platform Links">
                    <a
                      href="https://e.gov.ph"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-white text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg"
                      aria-label="Visit eGov Website (opens in new tab)"
                    >
                      Visit eGov Website
                    </a>
                    <a
                      href="https://play.google.com/store/apps/details?id=egov.app&hl=en_US"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-700 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-800 transition-all flex items-center gap-3 justify-center"
                      aria-label="Download eGov PH app on Google Play Store (opens in new tab)"
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                      </svg>
                      <div className="text-left">
                        <div className="text-xs">GET IT ON</div>
                        <div className="text-sm font-semibold -mt-1">Google Play</div>
                      </div>
                    </a>
                    <a
                      href="https://apps.apple.com/ph/app/egovph/id6447682225"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-700 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-800 transition-all flex items-center gap-3 justify-center"
                      aria-label="Download eGov PH app on Apple App Store (opens in new tab)"
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M17.05,20.28C16.03,21.23 14.96,20.95 13.95,20.46C12.88,19.96 11.89,19.94 10.76,20.46C9.33,21.13 8.57,20.81 7.67,20.28C3.54,17.54 4.13,12.27 8.75,12.04C9.84,12.1 10.61,12.68 11.26,12.72C12.29,12.5 13.28,11.89 14.38,11.97C15.73,12.08 16.74,12.64 17.42,13.65C14.57,15.35 15.23,19.4 17.05,20.28M12.03,11.93C11.88,9.82 13.63,8.1 15.66,7.93C16,10.29 13.37,12.08 12.03,11.93Z" />
                      </svg>
                      <div className="text-left">
                        <div className="text-xs">Download on the</div>
                        <div className="text-sm font-semibold -mt-1">App Store</div>
                      </div>
                    </a>
                    <a
                      href="https://appgallery.huawei.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-700 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-800 transition-all flex items-center gap-3 justify-center"
                      aria-label="Download eGov PH app on Huawei AppGallery (opens in new tab)"
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z" />
                      </svg>
                      <div className="text-left">
                        <div className="text-xs">EXPLORE IT ON</div>
                        <div className="text-sm font-semibold -mt-1">AppGallery</div>
                      </div>
                    </a>
                  </nav>
                </div>
              </div>
            </div>

            {/* Available Services */}
            <div className="mt-12">
              <h3 id="services-heading" className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Available eGov Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
                {servicesData.map((service, index) => (
                  <div key={index} role="listitem">
                    <ServiceCard
                      icon={service.icon}
                      title={service.title}
                      description={service.description}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}