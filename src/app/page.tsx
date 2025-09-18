"use client"  
import { FileText, Users, Building, Car, Briefcase, Heart, GraduationCap, Shield, MapPin } from "lucide-react";
import HomeCarousel from "@/components/sections/HomeCarousel";
import ServiceCard from "@/components/sections/ServiceCard";
import DateTime from "@/components/home/DateTime";
import CalendarSection from "@/components/home/CalendarSection";
import OrdinanceCard from "@/components/home/OrdinanceCard";
import NewsCard from "@/components/home/NewsCard";
import EventsCard from "@/components/home/EventsCard";

const services = [
  {
    icon: FileText,
    title: "Business Registration",
    description: "Register your business and obtain necessary permits online",
    href: "#business",
  },
  {
    icon: Building,
    title: "Building Permits",
    description: "Apply for construction and renovation permits",
    href: "#permits",
  },
  {
    icon: Car,
    title: "Vehicle Registration",
    description: "Register vehicles and renew registrations",
    href: "#vehicle",
  },
  {
    icon: Users,
    title: "Civil Registry",
    description: "Birth, death, and marriage certificates",
    href: "#civil",
  },
  {
    icon: Briefcase,
    title: "Employment Services",
    description: "Job placement and career development programs",
    href: "#employment",
  },
  {
    icon: Heart,
    title: "Health Services",
    description: "Public health programs and medical assistance",
    href: "#health",
  },
  {
    icon: GraduationCap,
    title: "Education Programs",
    description: "Scholarships and educational support",
    href: "#education",
  },
  {
    icon: Shield,
    title: "Public Safety",
    description: "Emergency services and community safety",
    href: "#safety",
  },
];

const news = [
  {
    date: "September 10, 2025",
    title: "New Digital Services Portal Launched",
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    excerpt: "Citizens can now access more government services online through our enhanced digital platform.",
    category: "Technology",
    readTime: "2 min read"
  },
  {
    date: "September 8, 2025",
    title: "Seven Lakes Festival 2025 Announcement",
    imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    excerpt: "Annual celebration of San Pablo's natural heritage scheduled for October 15-17, 2025.",
    category: "Events",
    readTime: "3 min read"
  },
  {
    date: "September 5, 2025",
    title: "Infrastructure Development Update",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    excerpt: "Major road improvements and public facilities upgrades underway across the city.",
    category: "Infrastructure",
    readTime: "4 min read"
  },
];

const ordinances = [
  {
    title: "Ordinance No. 2025-012",
    description: "Enhanced Traffic Management System",
    date: "September 15, 2025",
    status: "Active"
  },
  {
    title: "Ordinance No. 2025-011",
    description: "Environmental Protection Guidelines",
    date: "September 10, 2025",
    status: "Active"
  },
  {
    title: "Ordinance No. 2025-010",
    description: "Business Operating Hours Regulation",
    date: "September 5, 2025",
    status: "Active"
  }
];

const upcomingEvents = [
  {
    date: "2025-09-25",
    title: "City Council Meeting",
    time: "9:00 AM",
    location: "City Hall"
  },
  {
    date: "2025-09-28",
    title: "Community Health Fair",
    time: "8:00 AM",
    location: "Central Plaza"
  },
  {
    date: "2025-10-02",
    title: "Youth Development Program",
    time: "2:00 PM",
    location: "Community Center"
  },
  {
    date: "2025-10-15",
    title: "Seven Lakes Festival",
    time: "6:00 AM",
    location: "Various Venues"
  }
];


export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">


      {/* Hero */}
      <section className="w-full">
        <div className="text-center -mt-8">
          <HomeCarousel />
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          <DateTime />
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20">
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-emerald-600" />
              <div>
                <div className="font-semibold text-gray-900">City of San Pablo</div>
                <div className="text-sm text-gray-600">Laguna, Philippines</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    {/* News */}
      <section id="news" className="py-20 bg-gradient-to-r from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">News & Updates</h2>
            <p className="text-xl text-gray-600">Stay informed with the latest developments and initiatives</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((n, i) => <NewsCard key={i} {...n} />)}
          </div>
        </div>
      </section>

      {/* Ordinances */} 
      <section className="py-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Ordinances</h2>
            <p className="text-lg text-gray-600">Stay updated with the latest city ordinances and regulations</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {ordinances.map((o, i) => <OrdinanceCard key={i} {...o} />)}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          <CalendarSection events={upcomingEvents} />
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Upcoming Events</h3>
            {upcomingEvents.map((e, i) => <EventsCard key={i} {...e} />)}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">City Services</h2>
            <p className="text-xl text-gray-600">Access essential services and resources provided by the city government</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => <ServiceCard key={i} service={s} />)}
          </div>
        </div>
      </section>
    </div>
  );
}