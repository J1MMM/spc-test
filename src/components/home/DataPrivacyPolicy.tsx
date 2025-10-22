"use client";
import React, { useState, useEffect } from "react";

export default function DataPrivacyPolicyPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if already accepted/rejected
    const accepted = localStorage.getItem("dataPolicyAccepted");
    // if (!accepted) setIsOpen(true);
    setIsOpen(true);
  }, []);

  // Manage body scroll lock when modal is open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      return () => {
        const y = document.body.style.top;
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, parseInt(y || "0") * -1);
      };
    }
  }, [isOpen]);

  const handleAcceptAll = () => {
    localStorage.setItem("dataPolicyAccepted", "true");
    setIsOpen(false);
  };

  const handleRejectAll = () => {
    localStorage.setItem("dataPolicyAccepted", "false");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Background overlay */}
      <div className="fixed inset-0 z-[9998] bg-black/30" />

      {/* Popup container */}
      <div className="fixed bottom-0 left-0 right-0 z-[9999] bg-white shadow-[0_-8px_20px_rgba(0,0,0,0.25)]">
        <div className="p-6 w-full">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Text Section */}
            <div className="flex-1 space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">
                Data Privacy Policy
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed">
                The City Government of San Pablo values your privacy and is
                dedicated to protecting your personal data in compliance with
                the Data Privacy Act (DPA) of 2012 (Republic Act No. 10173).{" "}
                <a
                  href="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-medium underline"
                >
                  Read More
                </a>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 md:flex-shrink-0">
              <button
                onClick={handleRejectAll}
                className="px-6 py-2.5 font-medium text-slate-700 border border-slate-300 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                Reject All
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-6 py-2.5 font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
