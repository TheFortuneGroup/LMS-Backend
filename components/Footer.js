"use client";

import { Sparkles, Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowRight } from "lucide-react";

const links = {
  Skillify: ["About Us", "Careers", "Press", "Blog", "Impact Report", "Partners"],
  Learn: ["Browse Courses", "Degrees", "Certificates", "Skills Tracks", "For Enterprise", "Become an Instructor"],
  Support: ["Help Center", "Accessibility", "Contact Us", "Cookie Preferences", "Privacy Policy", "Terms of Use"],
};

export default function Footer() {
  return (
    <footer className="bg-[#121212] text-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-[#1A73E8] flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="text-white font-extrabold text-xl tracking-tight">
                skill<span className="text-[#1A73E8]">ify</span>
              </span>
            </a>
            <p className="text-sm text-[#818181] leading-relaxed mb-6 max-w-xs">
              Build in-demand skills and earn credentials from the world&apos;s top universities and
              companies — anywhere, anytime.
            </p>

            {/* Newsletter mini */}
            <div className="flex gap-2 mb-6">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-[#818181] focus:outline-none focus:border-[#1A73E8] transition-colors min-w-0"
              />
              <button className="px-4 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1558B0] text-white transition-colors flex-shrink-0">
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="flex gap-3">
              {[Facebook, Linkedin, Twitter, Youtube, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1A73E8] flex items-center justify-center text-[#818181] hover:text-white transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.12em] mb-5">
                {section}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-[#818181] hover:text-[#1A73E8] transition-colors duration-150"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App Download Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-8 border-y border-white/10">
          <span className="text-xs font-semibold text-[#818181] uppercase tracking-widest mr-2">
            Get the app
          </span>
          {[
            { label: "App Store", sub: "Download on the" },
            { label: "Google Play", sub: "Get it on" },
          ].map((a) => (
            <a
              key={a.label}
              href="#"
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-5 py-2.5 transition-all duration-200"
            >
              <div>
                <p className="text-[10px] text-[#818181] leading-none">{a.sub}</p>
                <p className="text-sm font-bold text-white leading-tight">{a.label}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p className="text-xs text-[#818181]">© 2025 Skillify, Inc. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a key={l} href="#" className="text-xs text-[#818181] hover:text-[#1A73E8] transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
