"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const carouselImages = [
  {
    src: "/news/carousel1.jpg",
    alt: "Scenic view of San Pablo City",
  },
  {
    src: "/news/carousel2.jpg",
    alt: "Cultural festival in San Pablo City",
  },
  {
    src: "/news/carousel3.jpg",
    alt: "Local delicacies in San Pablo City",
  },
];

function ImageCarouselItem({ src, alt }: { src: string; alt: string }) {
  return (
    <CarouselItem className="rounded-lg overflow-hidden">
      <Image
        src={src}
        alt={alt}
        className="w-full object-contain aspect-[5/4] sm:aspect-[4/3] md:aspect-[5/3]"
        width={800}
        height={300}
        priority={src === carouselImages[0].src} 
      />
    </CarouselItem>
  );
}

export default function HomeCarousel() {
  return (
    <div className="w-full bg-gradient-to-br from-emerald-50/20 via-white to-emerald-50/30">
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 text-center">
        <Carousel className="w-full mx-auto" opts={{ loop: true}}>
          <CarouselContent>
            {carouselImages.map((image, index) => (
              <ImageCarouselItem
                key={index}
                src={image.src}
                alt={image.alt}
              />
            ))}
          </CarouselContent>
          <div className="mt-4 flex justify-center space-x-2 sm:space-x-4">
            <CarouselPrevious className="px-3 py-1 sm:px-4 sm:py-2 text-sm sm:text-base bg-white border rounded-full shadow hover:bg-gray-100">
              Prev
            </CarouselPrevious>
            <CarouselNext className="px-3 py-1 sm:px-4 sm:py-2 text-sm sm:text-base bg-white border rounded-full shadow hover:bg-gray-100">
              Next
            </CarouselNext>
          </div>
        </Carousel>
      </div>
    </div>
  );
}
