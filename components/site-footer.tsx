import Image from "next/image";
import { Download } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo + About */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <Image
                src="/images/logo.svg"
                alt="SkillKwiz Logo"
                width={160}
                height={45}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm text-blue-200 mb-4 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="text-sm text-blue-200">
              <a href="/contact" className="hover:text-white transition-colors">
                Contact
              </a>
              <span className="mx-2">|</span>
              <a href="/sales" className="hover:text-white transition-colors">
                Sales
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Downloads */}
          <div>
            <h3 className="text-base font-semibold mb-4">Downloads</h3>
            <ul className="space-y-3 text-sm text-blue-200">
              <li>
                <a
                  href="/downloads/sample-brochure.pdf"
                  download="SkillKwiz-Brochure.pdf"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5 flex-shrink-0" />
                  Company Brochure
                </a>
              </li>
              <li>
                <a
                  href="/downloads/sample-assessment-guide.pdf"
                  download="SkillKwiz-Assessment-Guide.pdf"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5 flex-shrink-0" />
                  Assessment Guide
                </a>
              </li>
              <li>
                <a
                  href="/downloads/sample-skill-report.pdf"
                  download="SkillKwiz-Sample-Report.pdf"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5 flex-shrink-0" />
                  Sample Skill Report
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm text-blue-200">
              <p className="leading-relaxed">
                5th Block, Jayanagar,
                <br />
                Bangalore 560041
              </p>
              <p>
                <a href="mailto:info@skillkwiz.com" className="hover:text-white transition-colors">
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                <a href="tel:+919740377330" className="hover:text-white transition-colors">
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-700">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-center text-blue-200">
          Copyright © 2025 SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
