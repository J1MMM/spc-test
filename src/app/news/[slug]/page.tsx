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
  const params = useParams();
  const slug = params.id as string; // Can be undefined on initial render

  // 7. Setup hook and state
  const {
    data: articleResponse,
    loading,
    error,
    execute: fetchArticle,
  } = useGetArticleBySlug();
  const [article, setArticle] = useState<Article | null>(null);
  const [hasFetched, setHasFetched] = useState(false); // Flag to prevent re-fetching

  // 8. Fetch article when slug is available
  useEffect(() => {
    // Only fetch if we have a slug and haven't tried to fetch yet
    if (slug && !hasFetched) {
      setHasFetched(true);
      fetchArticle(slug);
    }
  }, [slug, hasFetched, fetchArticle]);

  // 9. Update state when data arrives
  useEffect(() => {
    if (
      typeof articleResponse === "object" &&
      articleResponse !== null &&
      !Array.isArray(articleResponse)
    ) {
      setArticle(articleResponse as Article);
    }
  }, [articleResponse]);

  // 10. Handle loading, error, and not found (REVISED LOGIC)

  // Show loader if:
  // 1. We don't have a slug yet (initial render)
  // 2. We have a slug and are actively loading
  if (!slug || loading) {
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

  // Handle errors after loading is complete
  if (!loading && error) {
    notFound(); // API call failed
  }

  // Handle "not found" after loading is complete
  if (!loading && !error && hasFetched && !article) {
    // We fetched, finished, had no error, but still no article.
    notFound();
  }

  // If we have an article, render it.
  if (article) {
    const articleDate = article.published_at
      ? new Date(article.published_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Date not available";

    const imageSrc =
      article.featured_media?.file_path ||
      "https://placehold.co/1200x600?text=No+Image";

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

                  <Markdown className="mt-6">
                    {article.body || "This article has no content."}
                  </Markdown>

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

  // Fallback, should be covered by the loader, but good to have.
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