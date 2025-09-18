"use client";
import { useState } from "react";
import { Phone, AlertCircle, Heart, Shield } from "lucide-react";

const hotlines = [
  { label: "Emergency Hotline", number: "911", icon: AlertCircle, urgent: true },
  { label: "City Hall Main", number: "(049) 562-1234", icon: Phone },
  { label: "Health Services", number: "(049) 562-5678", icon: Heart },
  { label: "Public Safety", number: "(049) 562-9012", icon: Shield },
];

export default function HotlinesSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-red-600 hover:bg-red-700 text-white p-3 shadow-lg 
          transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-300
          rounded-l-full"
        aria-label="Toggle Emergency Hotlines"
      >
        <Phone
          className={`w-5 h-5 transition-transform duration-300 ${
            isOpen ? "rotate-12" : ""
          }`}
        />
      </button>

      <div
        className={`
          absolute right-12 top-1/2 transform -translate-y-1/2
          bg-white/95 backdrop-blur-sm rounded-l-xl shadow-lg border border-white/20
          transition-all duration-300 ease-in-out
          ${
            isOpen
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 translate-x-full pointer-events-none"
          }
        `}
      >
        <div className="p-4 min-w-[220px]">
          <h3 className="text-sm font-semibold text-gray-900 mb-3 text-center">
            Emergency Hotlines
          </h3>
          {hotlines.map((hotline, index) => (
            <div
              key={index}
              className={`
                flex items-center space-x-3 p-3 rounded-lg mb-2 transition-all hover:scale-105
                ${
                  hotline.urgent
                    ? "bg-red-50 border border-red-200"
                    : "bg-gray-50 hover:bg-gray-100"
                }
              `}
            >
              <hotline.icon
                className={`w-5 h-5 ${
                  hotline.urgent ? "text-red-600" : "text-emerald-600"
                }`}
              />
              <div className="text-sm">
                <div className="font-medium text-gray-900">{hotline.label}</div>
                <div
                  className={`font-semibold ${
                    hotline.urgent ? "text-red-600" : "text-emerald-600"
                  }`}
                >
                  {hotline.number}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="px-4 pb-3">
          <div className="text-xs text-gray-400 text-center">
            Click phone icon to close
          </div>
        </div>
      </div>
    </div>
  );
}
