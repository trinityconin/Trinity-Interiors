import React, { useState } from 'react';
import { Phone, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <aside
      aria-label="Contact Trinity Quick Actions"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-center sm:items-end gap-3 pointer-events-auto select-none"
    >
      {/* 1. Dismissible Quick Consultation Pill */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2.5 bg-charcoal/95 text-ivory text-xs px-3.5 py-2 rounded-full border border-champagne/35 shadow-luxury-dark backdrop-blur-md animate-fadeIn mr-1">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <span className="font-light tracking-wide">
            Direct Line: <strong className="font-medium text-champagne">+91 94941 92310</strong>
          </span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-ivory/50 hover:text-champagne ml-1 p-0.5 transition-colors"
            aria-label="Dismiss quick action pill"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. Direct Phone Call Button (Launches Native Phone Dialer) */}
      <div className="relative group flex items-center justify-center">
        {/* Soft Gold / Champagne Base Halo Disc */}
        <div className="absolute w-[68px] h-[68px] rounded-full bg-champagne/15 border border-champagne/25 pointer-events-none" />

        {/* Animated Sonar Ripple Waves */}
        <span className="absolute w-[68px] h-[68px] rounded-full bg-champagne/30 animate-widget-ripple-1 pointer-events-none" />
        <span className="absolute w-[68px] h-[68px] rounded-full bg-champagne/20 animate-widget-ripple-2 pointer-events-none" />

        {/* Desktop Hover Tooltip */}
        <span className="hidden sm:block absolute right-16 px-2.5 py-1 bg-charcoal text-ivory text-[11px] font-mono rounded border border-champagne/30 shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
          Call +91 94941 92310
        </span>

        {/* Action Anchor */}
        <a
          href="tel:+919494192310"
          aria-label="Direct Phone Call to Trinity Constructions at +91 94941 92310"
          className="relative w-12 h-12 rounded-full bg-charcoal text-champagne border-2 border-champagne shadow-[0_4px_18px_rgba(0,0,0,0.35)] hover:bg-champagne hover:text-charcoal hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-champagne focus:ring-offset-2"
        >
          <Phone className="w-5 h-5 transition-transform" />
        </a>
      </div>

      {/* 3. WhatsApp Button (EXACT REPLICA OF USER REFERENCE IMAGE) */}
      <div className="relative group flex items-center justify-center">
        {/* Soft Mint Green Outer Halo Disc (matches user's screenshot background disc) */}
        <div className="absolute w-[80px] h-[80px] sm:w-[86px] sm:h-[86px] rounded-full bg-[#25D366]/18 border border-[#25D366]/20 pointer-events-none" />

        {/* Continuous Radar / Sonar Ripple Waves */}
        <span className="absolute w-[80px] h-[80px] sm:w-[86px] sm:h-[86px] rounded-full bg-[#25D366]/30 animate-widget-ripple-1 pointer-events-none" />
        <span className="absolute w-[80px] h-[80px] sm:w-[86px] sm:h-[86px] rounded-full bg-[#25D366]/20 animate-widget-ripple-2 pointer-events-none" />

        {/* Desktop Hover Tooltip */}
        <span className="hidden sm:block absolute right-20 px-2.5 py-1 bg-charcoal text-ivory text-[11px] font-mono rounded border border-champagne/30 shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
          WhatsApp +91 94941 92310
        </span>

        {/* Main WhatsApp Button */}
        <a
          href="https://wa.me/919494192310?text=Hello%20Trinity%20Team%2C%20I%20would%20like%20to%20discuss%20a%20home%20interior%20or%20construction%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Trinity (+91 94941 92310)"
          className="relative w-14 h-14 sm:w-[58px] sm:h-[58px] rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.48)] hover:shadow-[0_10px_32px_rgba(37,211,102,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 animate-subtle-bob"
        >
          {/* Official WhatsApp Logo Icon */}
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 sm:w-8 sm:h-8 fill-white"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}

