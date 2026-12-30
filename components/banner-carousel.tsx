"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Slide {
  id: number;
  image: string;
  imageAlt: string;
  badge: string;
  heading: string;
  subheading: string;
  cta: string;
  ctaHref: string;
  imagePosition: "right" | "left" | "center";
  textColor: "white" | "dark";
  overlay: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Secure testing center with candidates",
    badge: "Secure & Authenticated",
    heading: "Assessments in\nSecure Centers",
    subheading:
      "Candidates are biometrically authenticated and tested in proctored, secure environments—ensuring honest, reliable results every time.",
    cta: "Get Started",
    ctaHref: "/services",
    imagePosition: "right",
    textColor: "white",
    overlay: "bg-gradient-to-r from-[#050e2d]/90 via-[#050e2d]/60 to-transparent",
  },
  {
    id: 2,
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Employer selecting verified candidates",
    badge: "Simplified Hiring",
    heading: "Hire the Right Talent\nwith Verified Skills",
    subheading:
      "Access a pool of pre-assessed, skill-verified candidates. Eliminate technical interviews—make confident hiring decisions backed by data.",
    cta: "Post Assessment",
    ctaHref: "/services",
    imagePosition: "right",
    textColor: "white",
    overlay: "bg-gradient-to-r from-[#00418d]/90 via-[#00418d]/60 to-transparent",
  },
  {
    id: 3,
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Extensive skill assessment library",
    badge: "500+ Skill Assessments",
    heading: "Extensive Skill\nAssessment Library",
    subheading:
      "From IT and Finance to Law and Healthcare—our library covers every domain with role-specific, industry-validated assessments.",
    cta: "Explore Skills",
    ctaHref: "/services",
    imagePosition: "right",
    textColor: "white",
    overlay: "bg-gradient-to-r from-[#1a0a2e]/90 via-[#1a0a2e]/60 to-transparent",
  },
  {
    id: 4,
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Identity verification for candidates",
    badge: "Multi-layer Verification",
    heading: "Authenticate Identity,\nAuthenticate Skills",
    subheading:
      "Multi-factor ID verification—government ID, biometrics, and facial recognition—ensures every assessment result is 100% trustworthy.",
    cta: "Learn More",
    ctaHref: "/about",
    imagePosition: "right",
    textColor: "white",
    overlay: "bg-gradient-to-r from-[#002855]/90 via-[#002855]/60 to-transparent",
  },
];

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

export default function BannerCarousel() {
  const [[current, direction], setCurrent] = useState([0, 0]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback(
    (newDirection: number) => {
      setCurrent(([prev]) => [
        (prev + newDirection + slides.length) % slides.length,
        newDirection,
      ]);
    },
    []
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => paginate(1), 5000);
    return () => clearInterval(id);
  }, [paused, paginate]);

  const slide = slides[current];

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl mx-auto max-w-7xl px-4 md:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[380px] md:h-[480px] rounded-xl overflow-hidden shadow-2xl">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              className="object-cover"
              priority={current === 0}
              sizes="(max-width: 768px) 100vw, 1200px"
            />

            {/* Gradient overlay */}
            <div className={`absolute inset-0 ${slide.overlay}`} />

            {/* Text content */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-8 md:px-16 w-full">
                <div className="max-w-xl">
                  {/* Badge */}
                  <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.4 }}
                    className="inline-block bg-[#f73c5c] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider"
                  >
                    {slide.badge}
                  </motion.span>

                  {/* Heading */}
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight whitespace-pre-line drop-shadow-md"
                  >
                    {slide.heading}
                  </motion.h2>

                  {/* Sub */}
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-white/90 text-base md:text-lg mb-6 leading-relaxed"
                  >
                    {slide.subheading}
                  </motion.p>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    <Link
                      href={slide.ctaHref}
                      className="inline-flex items-center justify-center bg-[#f73c5c] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#d4304f] transition-all shadow-lg"
                    >
                      {slide.cta}
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Previous button */}
        <button
          onClick={() => paginate(-1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-2.5 shadow-lg transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 text-[#00418d]" />
        </button>

        {/* Next button */}
        <button
          onClick={() => paginate(1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-2.5 shadow-lg transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 text-[#00418d]" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() =>
                setCurrent(([prev]) => [i, i > prev ? 1 : -1])
              }
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-[#f73c5c] w-8 h-2.5"
                  : "bg-white/70 w-2.5 h-2.5 hover:bg-white"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
