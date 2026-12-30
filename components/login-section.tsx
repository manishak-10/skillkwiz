"use client";

import { useState, useRef } from "react";
import { Play, Pause, Download } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <section className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Left side — Skill Assessment Library */}
          <div className="w-full md:w-1/2 p-8 flex flex-col">
            <div className="text-center mb-6">
              <h2 className="text-4xl font-black leading-none mb-1">
                <span className="text-[#f73c5c]">SKILL</span>
              </h2>
              <h2 className="text-4xl font-black leading-none mb-1">
                <span className="text-[#00a8e8]">ASSESSMENT</span>
              </h2>
              <h2 className="text-4xl font-black leading-none">
                <span className="text-[#f6c648]">LIBRARY</span>
              </h2>
            </div>

            {/* Video thumbnail with play button */}
            <div className="relative rounded-xl overflow-hidden mb-6 bg-[#050e2d] cursor-pointer group" onClick={toggleVideo}>
              <video
                ref={videoRef}
                className="w-full h-40 object-cover"
                poster="/images/homepage/banner_video_poster.svg"
                loop
                playsInline
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
              </video>
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity ${isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
                <div className="w-14 h-14 bg-[#f73c5c] rounded-full flex items-center justify-center shadow-lg">
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white" />
                  ) : (
                    <Play className="w-6 h-6 text-white ml-1" />
                  )}
                </div>
              </div>
            </div>

            {/* Blue download links */}
            <div className="space-y-2 mt-auto">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Resources</p>
              <a
                href="/downloads/sample-assessment-guide.pdf"
                download="SkillKwiz-Assessment-Guide.pdf"
                className="flex items-center gap-2 text-[#00418d] hover:text-[#002d6b] text-sm font-medium hover:underline transition-colors"
              >
                <Download className="w-4 h-4 flex-shrink-0" />
                Download Assessment Guide
              </a>
              <a
                href="/downloads/sample-brochure.pdf"
                download="SkillKwiz-Brochure.pdf"
                className="flex items-center gap-2 text-[#00418d] hover:text-[#002d6b] text-sm font-medium hover:underline transition-colors"
              >
                <Download className="w-4 h-4 flex-shrink-0" />
                Download Company Brochure
              </a>
              <a
                href="/downloads/sample-skill-report.pdf"
                download="SkillKwiz-Sample-Report.pdf"
                className="flex items-center gap-2 text-[#00418d] hover:text-[#002d6b] text-sm font-medium hover:underline transition-colors"
              >
                <Download className="w-4 h-4 flex-shrink-0" />
                View Sample Skill Report
              </a>
            </div>
          </div>

          {/* Right side — Login Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              <h2 className="text-xl font-bold text-white mb-6">
                Sign in to SkillKwiz
              </h2>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = "/services"; }}>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    required
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center text-white text-sm cursor-pointer">
                    <input type="checkbox" className="h-4 w-4 mr-2 accent-[#f73c5c]" />
                    Remember me
                  </label>
                  <a href="#" className="text-white text-sm hover:underline">
                    Forgot Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73c5c] text-white p-3 rounded-md font-semibold hover:bg-[#d4304f] transition-all"
                >
                  Sign In
                </button>

                <div className="text-center text-white text-sm">
                  <p>— Or Login with —</p>
                  <div className="flex justify-center space-x-4 mt-3">
                    <button type="button" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow">
                      <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </button>
                    <button type="button" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Sign Up link */}
                <div className="text-center pt-2">
                  <p className="text-white/80 text-sm">
                    Don't have an account?{" "}
                    <Link
                      href="/services"
                      className="text-[#f6c648] font-semibold hover:underline"
                    >
                      Sign Up Free
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
