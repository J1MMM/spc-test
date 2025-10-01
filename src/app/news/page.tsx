"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { news } from "@/data/news";

export default function NewsPage() {
  // Sort news by date (latest first)
  const sortedNews = [...news].sort((a, b) => {
    const dateA = new Date(a.date); // date is mm-dd-yyyy
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      {/* Hero Section */}
      <section className="relative py-20 pt-40 px-4 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-6">
            <Building2 className="w-4 h-4 mr-2" />
            Local Updates
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">News and Updates</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            From upcoming events and community projects to local stories that inspire —
            here’s your hub for the latest updates that bring San Pableños together.
            Stay connected, stay informed!
          </p>
        </div>
      </section>

      {/* News Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedNews.map((item) => {
              const imageSrc =
                item.imageUrl && item.imageUrl.trim() !== ""
                  ? item.imageUrl
                  : "https://placehold.co/500x300?text=No+Image";

              return (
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
                      <div>
                        <div className="relative rounded-xl w-full h-48 overflow-hidden">
                          <Image
                            src={imageSrc}
                            alt={item.title || "News Image"}
                            fill
                            priority
                            className="object-cover"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src =
                                "https://placehold.co/500x300?text=No+Image";
                            }}
                          />
                        </div>
                        <div className="pt-4">{item.title}</div>
                      </div>
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      <div className="text-justify line-clamp-6">{item.excerpt}</div>
                    </CardDescription>
                    <Link
                      href={{
                        pathname: `/news/${item.id}`,
                      }}
                      className="text-emerald-600 hover:underline font-medium"
                    >
                      Read More
                    </Link>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
