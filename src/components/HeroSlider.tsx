import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import encheyImg from "@/assets/hero/enchey.jpg";
import rumtekImg from "@/assets/hero/rumtek.jpg";
import pemayangseImg from "@/assets/hero/pemayangtse.jpg";
import tashidingImg from "@/assets/hero/tashiding.jpg";

const slides = [
  { 
    src: encheyImg, 
    caption: "Enchey Monastery", 
    location: "Gangtok",
    description: "Sacred sanctuary above the clouds" 
  },
  { 
    src: rumtekImg, 
    caption: "Rumtek Monastery", 
    location: "Dharma Chakra Centre",
    description: "Seat of the Karmapa lineage" 
  },
  { 
    src: pemayangseImg, 
    caption: "Pemayangtse Monastery", 
    location: "Pelling",
    description: "Ancient wisdom in mountain serenity" 
  },
  { 
    src: tashidingImg, 
    caption: "Tashiding Monastery", 
    location: "West Sikkim",
    description: "Most sacred monastery of Sikkim" 
  },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative h-[75vh] overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentIndex ? "opacity-100" : "opacity-0"
          )}
        >
          <img
            src={slide.src}
            alt={slide.caption}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative container mx-auto px-4 h-full flex items-end pb-16">
        <div className="max-w-2xl text-white">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="text-accent font-medium">{slides[currentIndex].location}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight text-white">
              {slides[currentIndex].caption}
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
              {slides[currentIndex].description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/monasteries"
              className="prayer-button bg-primary hover:bg-primary-glow text-center"
            >
              Explore Monasteries
            </Link>
            <Link
              to="/map"
              className="prayer-button golden-accent text-center"
            >
              Interactive Map
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 text-white"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 text-white"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentIndex
                ? "bg-white scale-110"
                : "bg-white/50 hover:bg-white/70"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}