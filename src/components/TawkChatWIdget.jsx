"use client";
import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function TawkChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Detect if device is mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Load Tawk.to script
  useEffect(() => {
    var Tawk_API = window.Tawk_API || {};
    var Tawk_LoadStart = new Date();
    
    var s1 = document.createElement("script");
    s1.async = true;
    s1.src = "https://embed.tawk.to/68d9ea26438b6919521c9c5d/1j69jlabv";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    
    s1.onload = () => {
      setIsLoaded(true);
      
      // Hide the default Tawk widget
      if (window.Tawk_API) {
        window.Tawk_API.hideWidget();
      }
    };
    
    document.body.appendChild(s1);

    // Cleanup on unmount
    return () => {
      if (document.body.contains(s1)) {
        document.body.removeChild(s1);
      }
    };
  }, []);

  // Handle opening/closing chat
  const toggleChat = () => {
    if (window.Tawk_API) {
      if (isOpen) {
        window.Tawk_API.minimize();
      } else {
        window.Tawk_API.maximize();
      }
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="fixed right-6 bottom-6 z-50">
      {/* Chat Button */}
      <button
        onClick={toggleChat}
        disabled={!isLoaded}
        className={`
          bg-gradient-to-r from-emerald-500 to-emerald-600 
          hover:from-emerald-600 hover:to-emerald-700
          text-white p-4 rounded-full shadow-lg
          transition-all duration-300 hover:scale-110 
          focus:outline-none focus:ring-4 focus:ring-emerald-300
          ${!isLoaded ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Loading indicator */}
      {!isLoaded && (
        <div className="absolute -top-16 right-0 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 min-w-[150px]">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-gray-700">Loading chat...</span>
          </div>
        </div>
      )}

      {/* Helper tooltip */}
      {!isOpen && isLoaded && (
        <div className="absolute -top-14 right-0 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 min-w-[180px] opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <p className="text-sm text-gray-700 font-medium text-center">
            Need help? Chat with us!
          </p>
        </div>
      )}
    </div>
  );
}