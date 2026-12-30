"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const images = [
  { src: "/images/homepage/skills_1.png", alt: "Professional working in tech environment", rotate: "-rotate-6", hoverRotate: "hover:-rotate-2", zIndex: "z-10", position: "top-0 left-0" },
  { src: "/images/homepage/skills_2.png", alt: "Professional developer at workstation", rotate: "rotate-3", hoverRotate: "hover:rotate-0", zIndex: "", position: "bottom-0 left-[12%]" },
];

const imagesRight = [
  { src: "/images/homepage/skills_3.png", alt: "Business analyst viewing digital data", rotate: "rotate-6", hoverRotate: "hover:rotate-2", zIndex: "z-10", position: "top-0 right-0" },
  { src: "/images/homepage/skills_4.png", alt: "Professional in office reviewing reports", rotate: "-rotate-3", hoverRotate: "hover:rotate-0", zIndex: "", position: "bottom-0 right-[12%]" },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative w-full md:w-[30%] h-[360px]"
          >
            {images.map((img, i) => (
              <div
                key={i}
                className={`absolute w-[75%] h-[75%] ${img.position} transform ${img.rotate} ${img.hoverRotate} transition-transform duration-300 ${img.zIndex}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={280}
                  height={380}
                  className="rounded-2xl object-cover w-full h-full shadow-xl"
                />
              </div>
            ))}
          </motion.div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="w-full md:w-[36%] text-center z-20 py-6"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              SkillKwiz ensures professionals are evaluated accurately in
              their chosen fields. Our secure testing centers provide
              authenticated skill assessments, giving you instant access to
              verified reports—eliminating the need for lengthy technical
              interviews.
            </p>
            <div className="mt-6 flex justify-center gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-[#f73c5c]">500+</p>
                <p className="text-xs text-gray-500 mt-1">Skill Tests</p>
              </div>
              <div className="border-l border-gray-200" />
              <div>
                <p className="text-3xl font-bold text-[#00418d]">10K+</p>
                <p className="text-xs text-gray-500 mt-1">Candidates</p>
              </div>
              <div className="border-l border-gray-200" />
              <div>
                <p className="text-3xl font-bold text-[#f6c648]">99%</p>
                <p className="text-xs text-gray-500 mt-1">Accuracy</p>
              </div>
            </div>
          </motion.div>

          {/* Right images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative w-full md:w-[30%] h-[360px]"
          >
            {imagesRight.map((img, i) => (
              <div
                key={i}
                className={`absolute w-[75%] h-[75%] ${img.position} transform ${img.rotate} ${img.hoverRotate} transition-transform duration-300 ${img.zIndex}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={280}
                  height={380}
                  className="rounded-2xl object-cover w-full h-full shadow-xl"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
