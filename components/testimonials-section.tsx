"use client";

import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote: "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote: "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote: "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote: "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote: "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/5.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const navigate = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + testimonials.length) % testimonials.length);
    startInterval();
  };

  const prevIdx = (activeIndex - 1 + testimonials.length) % testimonials.length;
  const nextIdx = (activeIndex + 1) % testimonials.length;
  const visible = [testimonials[prevIdx], testimonials[activeIndex], testimonials[nextIdx]];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center text-[#00418d] mb-10"
        >
          What Our Clients Say
        </motion.h2>

        <div className="relative">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none hidden md:block"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#00418d]" />
          </button>

          <button
            onClick={() => navigate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none hidden md:block"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#00418d]" />
          </button>

          <div className="flex justify-center items-stretch gap-4 mb-8 overflow-hidden px-8">
            {visible.map((t, i) => (
              <div
                key={t.id}
                className={`bg-[#00418d] rounded-xl text-white flex flex-col transition-all duration-500 ${
                  i === 1
                    ? "w-full md:w-[46%] p-6 shadow-xl scale-100 z-20"
                    : "hidden md:flex md:w-[27%] p-4 opacity-60 scale-95 z-10"
                }`}
              >
                <div className="flex flex-col items-center mb-4">
                  <div className={`rounded-full overflow-hidden border-2 border-white mb-3 ${i === 1 ? "w-20 h-20" : "w-14 h-14"}`}>
                    <Image
                      src={t.image || "/images/homepage/5.png"}
                      alt={t.name}
                      width={i === 1 ? 80 : 56}
                      height={i === 1 ? 80 : 56}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className={`font-bold text-center ${i === 1 ? "text-lg" : "text-sm"}`}>{t.name}</h3>
                  <p className={`${i === 1 ? "text-sm" : "text-xs"} text-blue-200 text-center`}>{t.title}</p>
                  <div className="flex mt-2 gap-0.5">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className={`fill-[#f6c648] text-[#f6c648] ${i === 1 ? "w-4 h-4" : "w-3 h-3"}`} />
                    ))}
                  </div>
                </div>
                <p className={`text-center ${i === 1 ? "text-sm" : "text-xs"} ${i !== 1 ? "line-clamp-4" : ""} leading-relaxed`}>
                  "{t.quote}"
                </p>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActiveIndex(i); startInterval(); }}
                className={`rounded-full transition-all duration-300 ${i === activeIndex ? "bg-[#00418d] w-8 h-3" : "bg-gray-300 w-3 h-3"}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
