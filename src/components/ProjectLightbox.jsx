import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Tag, Image as ImageIcon } from 'lucide-react';

export default function ProjectLightbox({ project, onClose, onPrev, onNext, initialImageIndex = 0 }) {
  const [activeImgIdx, setActiveImgIdx] = useState(initialImageIndex);

  // Sync index when project or initialImageIndex changes
  useEffect(() => {
    setActiveImgIdx(initialImageIndex);
  }, [project, initialImageIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const images = project.images || (project.image ? [project.image] : []);
        if (images.length > 1) {
          setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length);
        } else if (onPrev) {
          onPrev();
        }
      } else if (e.key === 'ArrowRight') {
        const images = project.images || (project.image ? [project.image] : []);
        if (images.length > 1) {
          setActiveImgIdx((prev) => (prev + 1) % images.length);
        } else if (onNext) {
          onNext();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const images = project.images && project.images.length > 0 ? project.images : [project.image];
  const currentImage = images[activeImgIdx] || images[0];

  const handlePrevImage = (e) => {
    e?.stopPropagation();
    setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = (e) => {
    e?.stopPropagation();
    setActiveImgIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal-dark/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-charcoal rounded-2xl overflow-hidden border border-champagne/30 shadow-luxury-dark max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Controls */}
        <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-2">
          {/* City / Project Switchers in Header */}
          <div className="hidden sm:flex items-center gap-1 bg-charcoal/85 backdrop-blur-md px-2 py-1 rounded-full border border-champagne/30 text-xs">
            <button
              onClick={onPrev}
              className="px-2 py-1 text-ivory/80 hover:text-champagne transition-colors flex items-center gap-1"
              title="Previous City"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev City</span>
            </button>
            <span className="text-champagne/30">|</span>
            <button
              onClick={onNext}
              className="px-2 py-1 text-ivory/80 hover:text-champagne transition-colors flex items-center gap-1"
              title="Next City"
            >
              <span>Next City</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Close Modal Button */}
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-charcoal/85 text-ivory hover:text-champagne hover:bg-charcoal border border-champagne/40 backdrop-blur-md transition-all shadow-md active:scale-95"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Large Image Viewport */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[56vh] w-full bg-charcoal-dark overflow-hidden select-none flex-shrink-0">
          <img
            key={currentImage}
            src={currentImage}
            alt={`${project.city} residence interior photo ${activeImgIdx + 1}`}
            className="w-full h-full object-contain sm:object-cover transition-opacity duration-300"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent pointer-events-none opacity-60" />

          {/* Image Navigation Arrows inside Viewport */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-charcoal/80 text-ivory hover:text-champagne hover:bg-charcoal border border-champagne/40 backdrop-blur-md shadow-lg transition-all active:scale-90"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-charcoal/80 text-ivory hover:text-champagne hover:bg-charcoal border border-champagne/40 backdrop-blur-md shadow-lg transition-all active:scale-90"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Photo Counter Pill inside Viewport */}
          <div className="absolute bottom-3 left-4 z-20 flex items-center gap-1.5 bg-charcoal/90 backdrop-blur-md px-3 py-1 rounded-full border border-champagne/30 text-xs font-mono text-champagne">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>
              Photo {activeImgIdx + 1} of {images.length}
            </span>
          </div>
        </div>

        {/* Interactive Thumbnail Carousel Strip */}
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-2 sm:gap-3 px-4 py-2.5 bg-charcoal-dark border-y border-champagne/20 overflow-x-auto select-none">
            {images.map((imgSrc, idx) => (
              <button
                key={imgSrc}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`View photo ${idx + 1}`}
                className={`relative rounded-md overflow-hidden w-14 h-9 sm:w-16 sm:h-11 transition-all duration-200 shrink-0 ${
                  idx === activeImgIdx
                    ? 'ring-2 ring-champagne scale-105 opacity-100 shadow-[0_0_10px_rgba(182,155,114,0.6)]'
                    : 'opacity-50 hover:opacity-90 border border-champagne/20'
                }`}
              >
                <img src={imgSrc} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Details Footer */}
        <div className="p-5 sm:p-6 md:p-7 bg-charcoal text-ivory flex flex-col md:flex-row md:items-center justify-between gap-5 overflow-y-auto">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-champagne text-charcoal font-bold">
                Project {project.id}
              </span>
              <span className="text-xs uppercase tracking-architectural text-champagne flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {project.category}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-light text-ivory">
              {project.title}
            </h3>
            <p className="text-xs text-ivory/70 mt-1 flex flex-wrap items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-champagne" />
              <span>City: <strong className="text-champagne font-mono">{project.city}</strong></span>
              <span className="text-champagne/40 mx-1">·</span>
              <span>Project Type: {project.projectType}</span>
            </p>
          </div>

          <div className="max-w-md bg-charcoal-dark/70 p-3.5 sm:p-4 rounded-lg border border-champagne/15 text-xs text-ivory/80 space-y-1">
            <p className="font-semibold text-champagne uppercase tracking-wider text-[10px]">Delivered Scope</p>
            <p className="font-mono text-xs">{project.scope}</p>
            <p className="text-[11px] text-ivory/60 pt-1 border-t border-champagne/10">{project.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
