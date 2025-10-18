"use client";
import { useState, useEffect } from "react";
import { Clock, MapPin } from "lucide-react";

export default function MergedInfoCard() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!currentTime) return null;

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const formatTime = (date: Date) =>
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  return (
    <section className="py-3 sm:py-6 px-4" aria-label="Quick Information">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-6 overflow-hidden">
          <div className="flex flex-row items-center justify-between gap-3 sm:gap-8">
            {/* DateTime Section - Left */}
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <Clock className="w-5 sm:w-8 h-5 sm:h-8 text-white opacity-80 flex-shrink-0" />
              <div className="text-white">
                <div className="text-xs sm:text-sm opacity-90 whitespace-nowrap">
                  {formatDate(currentTime)}
                </div>
                <div className="text-base sm:text-2xl font-mono font-bold whitespace-nowrap">
                  {formatTime(currentTime)}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-px h-12 sm:h-16 bg-white/20 flex-shrink-0" />

            {/* Location Section - Right */}
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0 ml-auto">
              <div className="text-white text-right sm:text-left">
                <div className="text-xs sm:text-sm opacity-90 uppercase tracking-wider font-semibold whitespace-nowrap">
                  Location
                </div>
                <div className="text-xs sm:text-lg font-bold whitespace-nowrap">
                  City of San Pablo
                </div>
                <div className="text-xs opacity-80 whitespace-nowrap">
                  Laguna, Philippines
                </div>
              </div>
              <MapPin className="w-5 sm:w-8 h-5 sm:h-8 text-white opacity-80 flex-shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
