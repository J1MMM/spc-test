import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { Components } from "react-markdown";

// Sample news data with images and IDs
const news = [
  {
    id: "digital-services-portal-2025",
    title: "New Digital Services Portal Launched",
    date: "2025-09-10",
    category: "Technology",
    excerpt: "Citizens can now access more government services online through our enhanced digital platform.",
    content:
      "# Digital Services Portal\n\n![Digital Portal](https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)\n\nOur city has launched a **new digital services portal**, designed to make government services more accessible to all citizens. The platform allows users to apply for permits, register businesses, and access various public services from the comfort of their homes.\n\n## Key Features\n- ✅ Streamlined application processes\n- 📊 Real-time application tracking\n- 🔒 Secure document submission\n- 🌐 24/7 access to services\n\n> This initiative is part of our commitment to modernizing city operations and improving efficiency.",
  },
  {
    id: "seven-lakes-festival-2025",
    title: "Seven Lakes Festival 2025 Announcement",
    date: "2025-09-08",
    category: "Events",
    excerpt: "Annual celebration of San Pablo's natural heritage scheduled for October 15-17, 2025.",
    content:
      "# Seven Lakes Festival 2025\n\n![Seven Lakes](https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)\n\nThe **Seven Lakes Festival 2025** is set to take place from **October 15–17**, celebrating the natural beauty and cultural heritage of San Pablo City.\n\n## Festival Highlights\n- 🛶 *Guided lake tours*  \n- 🎭 Cultural performances  \n- 🍲 Local food and craft markets  \n- 🌱 Environmental awareness workshops  \n\n### Join Us!\nBring your family and friends to celebrate our city's **unique natural wonders** and *vibrant community spirit*.",
  },
  {
    id: "infrastructure-update-2025",
    title: "Infrastructure Development Update",
    date: "2025-09-05",
    category: "Infrastructure",
    excerpt: "Major road improvements and public facilities upgrades underway across the city.",
    content:
      "# Infrastructure Development Update\n\n![Construction](https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)\n\nThe city is undergoing **significant infrastructure improvements** to enhance the quality of life for residents.\n\n## Current Projects\n1. Road expansions and resurfacing\n2. Upgrades to public parks and recreational facilities\n3. Modernization of public transportation hubs\n4. Installation of energy-efficient street lighting\n\n---\n\n### Expected Completion\nThese projects are expected to be completed by **mid-2026**, ensuring safer and more efficient public spaces.",
  },
  {
    id: "renewable-energy-2025",
    title: "Renewable Energy Milestone Achieved",
    date: "2025-08-20",
    category: "Environment",
    excerpt: "Over 50% of the city's electricity now comes from renewable sources.",
    content:
      "# Renewable Energy Milestone 🌍\n\n![Solar Panels](https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)\n\nWe are proud to announce that **over half of the city’s electricity consumption now comes from renewable energy sources** such as solar, wind, and hydroelectric power.\n\n## Sustainability Goals\n- Reduce greenhouse gas emissions by *40%* by 2030\n- Expand solar panel installations on public buildings\n- Offer incentives for residents to adopt renewable energy\n\n---\n\n### Looking Ahead\nOur city continues to lead the way in building a **cleaner, greener future**.",
  },
];

// Custom image renderer for ReactMarkdown with explicit types
const renderers: Components = {
  img: (props) => (
    <figure className="relative w-full h-64 my-4">
      <Image
        src={typeof props.src === "string" ? props.src : "/fallback-image.jpg"}
        alt={props.alt ?? "News image"}
        fill
        className="object-cover rounded-lg"
        sizes="(max-width: 768px) 100vw,
               (max-width: 1200px) 50vw,
               33vw"
      />
    </figure>
  ),
};
export default function NewsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* News Header */}
      <section className="w-full bg-gradient-to-br from-emerald-50/20 via-white to-emerald-50/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            City News & Updates
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest news, events, and announcements from our city.
          </p>
        </div>
      </section>

      {/* News Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <Card
                key={item.id}
                className="bg-white shadow-md hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <p className="text-sm text-gray-500">{item.date}</p>  
                  </div>
                  <CardTitle className="text-2xl font-semibold text-gray-900 mt-2">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {item.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose text-gray-700">
                    <ReactMarkdown components={renderers}>
                      {item.content}
                    </ReactMarkdown>
                  </div>
                  <Link
                    href={`/news/${item.id}`}
                    className="text-emerald-600 hover:text-emerald-800 font-medium mt-4 inline-block"
                  >
                    Read More
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}