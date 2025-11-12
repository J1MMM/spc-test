"use client"; // 1. Must be a client component to use hooks

import { notFound, useParams } from "next/navigation"; // 2. Import hooks
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { Markdown } from "@/components/Markdown";
import { useGetArticleBySlug } from "@/hooks/useApi"; // 3. Import the hook
import { useEffect, useState } from "react"; // 4. Import hooks
import { Loader2 } from "lucide-react";

// 5. Define the full Article type
interface Article {
  article_id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  published_at: string | null;
  category: {
    name: string;
  } | null;
  featured_media: {
    file_path: string;
  } | null;
}

export default function NewsArticlePage() {
  const params = useParams(); // 6. Get params
  // Use 'slug' to match the file name [slug]/page.tsx
  const slug = params.slug as string; 

  // 7. Setup hook and state
  const { data: articleResponse, loading, error, execute: fetchArticle } = useGetArticleBySlug();
  const [article, setArticle] = useState<Article | null>(null);

  // 8. Fetch article when slug is available
  useEffect(() => {
    if (slug) {
      fetchArticle(slug);
    }
  }, [slug, fetchArticle]);

  // 9. Update state when data arrives (CORRECTED)
  useEffect(() => {
    // articleResponse IS the object, or null.
    // Check if it's an object and not an array
    if (typeof articleResponse === 'object' && articleResponse !== null && !Array.isArray(articleResponse)) {
      setArticle(articleResponse as Article);
    }
  }, [articleResponse]);

  // 10. Handle loading, error, and not found
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    // The API hook throws an error, which can be caught by an error boundary,
    // or you can trigger a 404.
    notFound();
  }

  if (!article && !loading) {
    // If not loading and article is still null, it wasn't found
    notFound();
  }
  
  if (!article) {
    // This state is hit before loading or if data is null
    return null;
  }


  // 11. Render dynamic article data
  const articleDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date not available";

  const imageSrc = article.featured_media?.file_path || "https://placehold.co/1200x600?text=No+Image";

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <Card className="bg-white shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {article.category?.name || "Uncategorized"}
                  </span>
                  <p className="text-sm text-gray-500">{articleDate}</p>
                </div>
                <CardTitle className="text-3xl font-bold text-gray-900 mt-2">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative w-full h-96">
                  <Image
                    src={imageSrc}
                    alt={article.title}
                    fill
                    className="object-cover rounded-t-2xl"
                    priority
                  />
                </div>

                <Markdown className="mt-6">{article.body || "This article has no content."}</Markdown>

                <Link
                  href="/news"
                  className="text-emerald-600 hover:text-emerald-800 font-medium mt-4 inline-block"
                >
                  Back to News
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}