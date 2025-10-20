"use client";
import React, { useState } from "react";

export default function DataPrivacyPolicyPopup() {
  const [isOpen, setIsOpen] = useState(true);

  const handleAcceptAll = () => setIsOpen(false);
  const handleRejectAll = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <>
      {/* Background overlay with max z-index */}
      <div className="fixed inset-0 z-[9998] w-full bg-black/30 shadow-[0_-8px_15px_rgba(0,0,0,0.25)]" />

      {/* Popup with max z-index */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl z-[9999] max-h-[60vh] overflow-y-auto w-full">
        {/* Main Content */}
        <div className="p-8 space-y-6 w-full">
          {/* Title */}
          <h2 className="text-2xl font-bold text-slate-900 text-center">
            Data Privacy Policy
          </h2>

          {/* Content */}
          <div className="space-y-4 text-slate-700 text-sm leading-relaxed text-start max-w-5xl mx-auto">
            <p>
              The City Government of San Pablo values your privacy and is
              dedicated to protecting your personal data in compliance with the
              Data Privacy Act (DPA) of 2012 (Republic Act No. 10173).{" "}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium underline"
              >
                Read More
              </a>
            </p>
            {/* <p>
              This Privacy Notice explains how we process and protect your
              personal data.
            </p>
            <p>
              This Privacy Notice is for the SPC Website.{" "}
             
            </p> */}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-slate-50 border-t border-slate-200 px-8 py-4 flex gap-3 justify-end w-full">
          <button
            onClick={handleRejectAll}
            className="px-6 py-2.5 font-medium text-slate-700 border border-slate-300 hover:bg-slate-100 transition-colors"
          >
            Reject All
          </button>
          <button
            onClick={handleAcceptAll}
            className="px-6 py-2.5 font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </>
  );
}
