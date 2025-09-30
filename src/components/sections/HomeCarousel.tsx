"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

const carouselImages = [
  {
    src: "/news/carousel1.jpg",
    alt: "San Pablo City officials and employees celebrating the 125th anniversary of the Civil Service Commission",
    title: "125 Years of Civil Service Commission",
    subtitle:
      "Celebrating public service with the theme: 'Bawat Kawani, Lingkod Bayani, Puso, Dangal, at Galing Para sa Bayan'",
  },
  {
    src: "/news/carousel2.jpg",
    alt: "San Pablo City residents participating in a cultural event for a Guinness World Record attempt",
    title: "San Pablo City's Cultural Pride",
    subtitle:
      "Guinness World Record: Most coconut seedlings planted in 15 minutes",
  },
  {
    src: "/news/carousel3.jpg",
    alt: "Mayor Najie B. Gapangada taking his oath of office before the people of San Pablo City",
    title: "Committed to Serve",
    subtitle: "Mayor Najie B. Gapangada during his oath-taking ceremony",
  },
];

function ImageCarouselItem({
  src,
  alt,
  title,
  subtitle,
  isActive = false,
}: {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  isActive?: boolean;
}) {
  return (
    <CarouselItem className="pl-2 md:pl-4">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
        {/* Container with responsive aspect ratio */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            className={`
              object-cover transition-all duration-700 ease-out
              ${isActive ? "scale-105" : "scale-100"}
              group-hover:scale-110
            `}
            priority={src === carouselImages[0].src}
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/0 via-teal-600/0 to-green-600/0 group-hover:from-emerald-600/30 group-hover:via-teal-600/20 group-hover:to-green-600/30 transition-all duration-500" />
        </div>

        {/* Text overlay with better mobile positioning */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-12">
          <div
            className={`
              transform transition-all duration-700 ease-out
              ${isActive ? "translate-y-0 opacity-100" : "translate-y-2 opacity-90"}
              group-hover:translate-y-0 group-hover:opacity-100
            `}
          >
            <h3 className="text-left text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 sm:mb-2 md:mb-3 drop-shadow-lg leading-tight">
              {title}
            </h3>
            <p className="text-left text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-white/90 max-w-2xl drop-shadow-md leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Hover effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>
      </div>
    </CarouselItem>
  );
}

export default function HomeCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // listen to slide changes
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrentSlide(api.selectedScrollSnap());
    api.on("select", update);
    update();
    return () => {
      api.off("select", update);
    };
  }, [api]);

  // autoplay
  useEffect(() => {
    if (!api || !isAutoplay) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [api, isAutoplay]);

  return (
    <div className="w-full bg-gradient-to-br from-slate-50 via-white to-emerald-50/20 pt-8 sm:pt-12">
      <div className="px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-24 pt-32 sm:pt-28 md:pt-32">
        <Carousel
          className="w-full mx-auto relative"
          opts={{
            loop: true,
          }}
          setApi={setApi}
        >
          <CarouselContent>
            {carouselImages.map((image, index) => (
              <ImageCarouselItem
                key={index}
                src={image.src}
                alt={image.alt}
                title={image.title}
                subtitle={image.subtitle}
                isActive={index === currentSlide}
              />
            ))}
          </CarouselContent>

          {/* Navigation buttons - hidden on very small screens */}
          <CarouselPrevious
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10
            w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full 
            bg-white/90 backdrop-blur-sm border-0 shadow-lg
            hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 
            hover:text-white hover:shadow-xl hover:scale-110
            transition-all duration-300 group
            hidden xs:flex"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          </CarouselPrevious>

          <CarouselNext
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10
            w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full 
            bg-white/90 backdrop-blur-sm border-0 shadow-lg
            hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 
            hover:text-white hover:shadow-xl hover:scale-110
            transition-all duration-300 group
            hidden xs:flex"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          </CarouselNext>

          {/* Indicators with better mobile spacing */}
          <div className="absolute bottom-2 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-10">
            <div className="flex space-x-1.5 sm:space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1.5 sm:px-3 sm:py-2">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`
                    h-1.5 sm:h-2 rounded-full transition-all duration-300
                    ${index === currentSlide
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 w-4 sm:w-6 md:w-8"
                      : "bg-white/60 hover:bg-white/80 w-1.5 sm:w-2 md:w-3"}
                  `}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Autoplay control - better mobile sizing */}
          <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10">
            <button
              onClick={() => setIsAutoplay((prev) => !prev)}
              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full 
                bg-white/20 backdrop-blur-sm border border-white/30
                hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 
                hover:text-white hover:border-transparent
                transition-all duration-300"
            >
              {isAutoplay ? (
                <Pause className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mx-auto text-white" />
              ) : (
                <Play className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mx-auto text-white" />
              )}
            </button>
          </div>
        </Carousel>
      </div>
    </div>
  );
}