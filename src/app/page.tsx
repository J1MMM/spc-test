import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div>
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-primary-50 via-white to-primary-50/30">
          <div className="px-4 md:px-6 text-center">
            <div className="space-y-6">
              <div className="inline-block rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700 mb-4">
                ✨ Discover San Pablo City, Laguna
              </div>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-gray-900 font-serif md:text-7xl">
                Explore the Heart <br /> of the Seven Lakes
              </h1>
              <p className="text-lg text-gray-600 md:text-xl max-w-2xl mx-auto">
                Welcome to San Pablo City, Laguna – a vibrant destination where nature, culture, and community thrive. 
                Discover the beauty of the Seven Lakes, indulge in local delicacies, and experience warm Filipino hospitality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" className="text-white hover:bg-primary-700 bg-primary shadow-xl px-8 py-3">
                  Plan Your Visit <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-200 text-primary-700 hover:bg-primary-50 px-8 py-3 bg-transparent"
                >
                  Learn More
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Start your adventure today!</p>
            </div>
            <div className="mt-12 md:mt-16">
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}