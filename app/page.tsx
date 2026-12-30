"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import BannerCarousel from "@/components/banner-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── HERO: Video Banner ─────────────────────────────────── */}
      <section className="relative w-full h-screen min-h-[560px] max-h-[800px] text-white overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/homepage/banner_video_poster.svg"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full pt-20">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight drop-shadow-lg">
                Assessments in Secure Centers
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200 drop-shadow">
                SkillKwiz ensures professionals are evaluated accurately in
                their chosen fields with verified, authenticated assessments.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73c5c] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#d4304f] transition-all shadow-lg"
                >
                  Get Started
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/40 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-all"
                >
                  Sign Up Free
                </Link>
              </div>
            </motion.div>

            {/* Right: Globe image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
              className="hidden lg:flex justify-center items-center"
            >
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment platform"
                width={500}
                height={500}
                className="w-full max-w-md h-auto drop-shadow-2xl"
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CALL CENTER IMAGE ───────────────────────────────────── */}
      <div className="w-full bg-white py-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto px-6"
        >
          <Image
            src="/images/homepage/call-center.png"
            alt="SkillKwiz assessment center agents"
            width={1280}
            height={636}
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>

      {/* ── SKILLKWIZ TAG ───────────────────────────────────────── */}
      <div className="bg-white px-6 pb-4">
        <div className="max-w-6xl mx-auto">
          <div className="inline-block bg-[#f6c648] text-[#00418d] py-3 px-8 transform skew-x-6 -ml-2 shadow">
            <div className="transform -skew-x-6">
              <h2 className="text-lg md:text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* ── FOUR-SLIDE BANNER CAROUSEL ──────────────────────────── */}
      <section className="bg-white py-6">
        <BannerCarousel />
      </section>

      {/* ── REST OF PAGE ────────────────────────────────────────── */}
      <div className="bg-white">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
