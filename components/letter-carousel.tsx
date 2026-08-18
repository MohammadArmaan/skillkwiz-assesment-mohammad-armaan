"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  backgroundImage: string;
  position: "left" | "center";
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides: CarouselSlide[] = [
    {
      title: "Skill Assessment",
      backgroundImage:
        "/images/homepage/Carousel/Drivers License.jpg",
      position: "left",
    },
    {
      title: "Quiz Excellence",
      backgroundImage:
        "/images/homepage/Carousel/Pick - Laptop.jpg",
      position: "left",
    },
    {
      title: "Learning Journey",
      backgroundImage:
        "/images/homepage/Carousel/Secure Center.jpg",
      position: "left",
    },
    {
      title: "Hiring Simplified",
      backgroundImage:
        "/images/homepage/Carousel/Skill Library.jpg",
      position: "center",
    },
  ];

  const nextSlide = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAnimating]);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden pt-[100px] md:pt-[120px]">
      {/* =========================
          Slides
      ========================== */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full z-0 transition-all duration-500 ease-in-out ${
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : index < currentSlide
                ? "opacity-0 -translate-x-full"
                : "opacity-0 translate-x-full"
            }`}
          >
            {/* Banner Image */}
            <Image
              src={slide.backgroundImage}
              alt={slide.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />

            {/* =========================
                Title
            ========================== */}
            <div
              className={`absolute top-[110px] md:top-[130px] z-40 ${
                slide.position === "left"
                  ? "left-4 md:left-6"
                  : "left-1/2 -translate-x-1/2"
              }`}
            >
              <h1 className="text-[23.5px] md:text-[30px] font-bold whitespace-nowrap drop-shadow-md">
                {/* First word */}
                <span className="text-[#345f92]">
                  {slide.title.split(" ")[0]}
                </span>

                {/* Remaining words */}
                {slide.title.split(" ").length > 1 && (
                  <>
                    {" "}
                    <span
                      className={ "text-[#d4b53c]"
                      }
                    >
                      {slide.title
                        .split(" ")
                        .slice(1)
                        .join(" ")}
                    </span>
                  </>
                )}
              </h1>
            </div>
          </div>
        ))}
      </div>

      {/* =========================
          Previous Button
      ========================== */}
      <button
        onClick={prevSlide}
        disabled={isAnimating}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all disabled:opacity-50"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-[#345f92]" />
      </button>

      {/* =========================
          Next Button
      ========================== */}
      <button
        onClick={nextSlide}
        disabled={isAnimating}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all disabled:opacity-50"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-[#345f92]" />
      </button>

      {/* =========================
          Indicators
      ========================== */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setCurrentSlide(index);
              }
            }}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-[#345f92]"
                : "w-2.5 bg-[#345f92]/50 hover:bg-[#345f92]"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}