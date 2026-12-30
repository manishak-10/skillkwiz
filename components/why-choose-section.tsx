"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const cards = [
  {
    gif: "/images/homepage/books.gif",
    title: "Skill Library",
    desc: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    rotate: "-5deg",
    delay: 0,
  },
  {
    gif: "/images/homepage/guard.gif",
    title: "Secure Testing",
    desc: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and security numbers, which are periodically validated throughout the test.",
    rotate: "0deg",
    delay: 0.1,
    featured: true,
  },
  {
    gif: "/images/homepage/dollar.gif",
    title: "Flexible Pricing",
    desc: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    rotate: "5deg",
    delay: 0.2,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Top blue band */}
      <div className="absolute top-0 left-0 right-0 h-[45%] z-0">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Bottom blue band */}
      <div className="absolute bottom-0 left-0 right-0 h-[45%] z-0">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
        />
        {/* Globe overlay */}
        <div className="absolute inset-0 flex justify-center items-center opacity-30 pointer-events-none">
          <Image
            src="/images/homepage/home_globe.gif"
            alt=""
            width={600}
            height={600}
            className="w-full max-w-2xl"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73c5c]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-sm">
            Discover our unique value propositions designed to enhance your
            recruitment strategy. Experience the difference SkillKwiz can make
            in your organization.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row justify-center items-end gap-6 mb-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: card.delay }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`bg-white rounded-xl p-6 text-black shadow-xl flex-1 max-w-xs ${
                card.featured ? "md:-mt-8 md:z-20" : "md:z-10"
              }`}
              style={{ transform: `rotate(${card.rotate})` }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <Image
                    src={card.gif}
                    alt={card.title}
                    width={64}
                    height={64}
                    className="w-16 h-16 object-cover"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-lg font-bold text-center mb-3">
                {card.title}
              </h3>
              <p className="text-gray-600 text-center text-xs leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center pt-6"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Join the Talent Revolution
          </h3>
          <p className="text-white/80 max-w-2xl mx-auto mb-6 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#f6c648] transition-all shadow"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
