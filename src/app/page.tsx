import HomeCarousel from '@/components/sections/HomeCarousel';

export default function HomePage() {
  return (
    <div>
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-br from-emerald-50/20 via-white to-emerald-50/30">
          <div className="px-4 md:px-6 text-center">
            <div className='-mt-8 px-10'>
              <HomeCarousel />
            </div>
          </div>
        </section>
    </div>
  );
}