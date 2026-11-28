import React, { useState } from 'react';
import { ArrowUpRight, Eye, MapPin, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectLightbox from './ProjectLightbox';

// Individual Card Carousel Component
function ProjectCard({ project, onOpenLightbox }) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const images = project.images && project.images.length > 0 ? project.images : [project.image];

  const enableAllSlides = () => {
    if (!hasInteracted) setHasInteracted(true);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    enableAllSlides();
    setCurrentImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    enableAllSlides();
    setCurrentImgIdx((prev) => (prev + 1) % images.length);
  };

  const handleDotClick = (e, index) => {
    e.stopPropagation();
    enableAllSlides();
    setCurrentImgIdx(index);
  };

  return (
    <div
      onClick={() => onOpenLightbox(project, currentImgIdx)}
      onMouseEnter={enableAllSlides}
      onTouchStart={enableAllSlides}
      className="group cursor-pointer rounded-xl overflow-hidden bg-charcoal-dark border border-champagne/20 shadow-luxury-dark hover:border-champagne/60 transition-all duration-500 flex flex-col justify-between"
    >
      {/* Image Frame Carousel with Luxury Controls */}
      <div className="relative aspect-[16/11] overflow-hidden bg-charcoal select-none">
        {/* Render stacked images: Slide 0 initially, and slides 1-4 on hover/interaction */}
        {images.map((imgSrc, imgIndex) => {
          const shouldLoad = imgIndex === 0 || hasInteracted || imgIndex === currentImgIdx;
          return shouldLoad ? (
            <img
              key={imgSrc}
              src={imgSrc}
              alt={`${project.city} - ${project.title} (Slide ${imgIndex + 1})`}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out ${
                imgIndex === currentImgIdx
                  ? 'opacity-100 scale-100 group-hover:scale-105'
                  : 'opacity-0 scale-100 pointer-events-none'
              }`}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          ) : null;
        })}

        {/* Ambient Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal/20 to-transparent opacity-75 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

        {/* Badges: Top-Left (City & Category) */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 z-10">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-charcoal/90 backdrop-blur-md text-champagne border border-champagne/40">
            {project.city}
          </span>
          <span className="text-[10px] uppercase tracking-architectural font-medium px-2.5 py-1 rounded bg-ivory/95 text-charcoal shadow-sm">
            {project.category}
          </span>
        </div>

        {/* Counter Badge: Top-Right */}
        <div className="absolute top-3.5 right-3.5 z-10">
          <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-charcoal/80 backdrop-blur-md text-champagne border border-champagne/30">
            {String(currentImgIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>

        {/* Carousel Previous Chevron Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous image for ${project.city}`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-charcoal/85 text-ivory hover:text-champagne hover:bg-charcoal border border-champagne/40 backdrop-blur-md shadow-lg transition-all active:scale-90 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {/* Carousel Next Chevron Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next image for ${project.city}`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-charcoal/85 text-ivory hover:text-champagne hover:bg-charcoal border border-champagne/40 backdrop-blur-md shadow-lg transition-all active:scale-90 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Center Hover Pill to Open Lightbox */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="glass-charcoal px-3.5 py-1.5 rounded-full text-[11px] font-medium text-champagne flex items-center gap-1.5 border border-champagne/40 shadow-luxury">
            <Eye className="w-3.5 h-3.5" />
            <span>Open Gallery</span>
          </div>
        </div>

        {/* Dot Pagination: Bottom Center */}
        {images.length > 1 && (
          <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 z-20">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => handleDotClick(e, idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full h-1.5 ${
                  idx === currentImgIdx
                    ? 'w-5 bg-champagne shadow-[0_0_8px_rgba(182,155,114,0.8)]'
                    : 'w-1.5 bg-ivory/40 hover:bg-ivory/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Card Text Details */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3
            className={`text-xl sm:text-2xl lg:text-lg xl:text-xl font-serif font-light text-ivory group-hover:text-champagne transition-colors leading-snug ${
              project.city === 'Hyderabad' || project.city === 'Tirupati'
                ? 'mb-6 sm:mb-7'
                : 'mb-2'
            }`}
          >
            {project.title}
          </h3>

          <div
            className={`space-y-1.5 text-xs text-ivory/70 mb-4 ${
              project.city === 'Hyderabad' || project.city === 'Tirupati'
                ? 'pt-1'
                : ''
            }`}
          >
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-champagne shrink-0" />
              <span>City: <strong className="font-mono text-champagne font-semibold text-xs tracking-wide">{project.city}</strong></span>
            </p>
            <p className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-champagne shrink-0" />
              <span>Project: <span className="text-ivory/90">{project.projectType}</span></span>
            </p>
          </div>
        </div>

        <div className="pt-3.5 border-t border-champagne/15 text-xs">
          <span className="text-[10px] font-mono uppercase tracking-wider text-champagne block mb-1">
            Delivered Scope
          </span>
          <p className="text-xs text-ivory/85 font-light leading-relaxed">
            {project.scope}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ onBookClick }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const openLightbox = (project, imageIndex = 0) => {
    setSelectedProject(project);
    setSelectedImageIndex(imageIndex);
  };

  const closeLightbox = () => {
    setSelectedProject(null);
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = projectsData.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % projectsData.length;
    setSelectedProject(projectsData[nextIndex]);
    setSelectedImageIndex(0);
  };

  const handlePrevProject = () => {
    if (!selectedProject) return;
    const currentIndex = projectsData.findIndex((p) => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + projectsData.length) % projectsData.length;
    setSelectedProject(projectsData[prevIndex]);
    setSelectedImageIndex(0);
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-charcoal text-ivory relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-champagne/20 pb-12">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-architectural text-champagne font-semibold block mb-3">
              PORTFOLIO · COMPLETED RESIDENCES
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight text-ivory leading-tight">
              Spaces that speak <span className="italic font-normal text-champagne">for themselves.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm sm:text-base text-ivory/70 font-light leading-relaxed mb-6">
              Explore our residential interiors and construction work across Banglore, Hyderabad, Tirupati, and Kurnool.
            </p>
            <button
              onClick={onBookClick}
              className="btn-luxury-outline px-6 py-2.5 rounded text-xs tracking-widest font-semibold flex items-center gap-2 group hover:bg-champagne/10"
            >
              <span>Schedule A Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Portfolio Showcase Grid (4 City Cards with Carousels) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenLightbox={openLightbox}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Full Gallery & City Navigation */}
      <ProjectLightbox
        project={selectedProject}
        initialImageIndex={selectedImageIndex}
        onClose={closeLightbox}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </section>
  );
}
