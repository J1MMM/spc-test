import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { news } from "@/data/news";
import Link from "next/link";
import Image from "next/image";
import { Markdown } from "@/components/Markdown";
// Generate static parameters for dynamic routes
export async function generateStaticParams() {
  return news.map((item) => ({
    id: item.id,
  }));
}
export default function NewsArticlePage({
  params,
}: {
  params: { id: string };
}) {
  const article = news.find((item) => item.id === params?.id);
  if (!article) {
    notFound();
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <Card className="bg-white shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <p className="text-sm text-gray-500">{article.date}</p>
                </div>
                <CardTitle className="text-3xl font-bold text-gray-900 mt-2">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative w-full h-96">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover rounded-t-2xl"
                    priority
                  />
                </div>

                <Markdown className="mt-6">{article.content}</Markdown>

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
