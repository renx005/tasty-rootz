"use client";

import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-green-100 text-bark-700 pt-20 pb-10 px-6 relative" style={{ background: "#EBF7ED" }}>
      {/* Subtle radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-40 bg-[radial-gradient(circle_at_center,rgba(77,184,96,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-md border border-green-100 group-hover:scale-105 transition-transform duration-300 bg-white">
                <Image 
                  src="/images/logo.jpeg" 
                  alt="Tasty Rootz Logo" 
                  fill 
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            </a>

            <p className="text-sm font-light leading-relaxed" style={{ color: "#3D6648" }}>
              Crafting authentic, stone-ground homemade spice blends with carefully handpicked ingredients and zero additives. We respect purity.
            </p>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/tasty_rootz/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-green-200 hover:border-green-400 hover:bg-green-100 text-green-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>

              <a
                href="https://wa.me/917025440117"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-green-200 hover:border-green-400 hover:bg-green-100 text-green-600 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.334 5.395 0 11.95 0a11.821 11.821 0 018.413 3.48 11.815 11.815 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.704-1.46L0 24zm6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c5.454 0 9.888-4.434 9.89-9.885a9.825 9.825 0 00-2.892-6.995 9.825 9.825 0 00-6.993-2.898c-5.45 0-9.884 4.434-9.888 9.885-.002 2.096.547 4.142 1.588 5.945l-1.007 3.658 3.593-.169z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest pb-2 border-b border-green-200" style={{ color: "#1A3020" }}>
              Explore
            </h4>
            <ul className="space-y-3 text-sm font-light">
              {[
                { label: "Our Products", href: "#products" },
                { label: "Preparation Method", href: "#process" },
                { label: "Kitchen Recipes", href: "#recipes" },
                { label: "Customer Reviews", href: "#testimonials" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-green-600 hover:translate-x-1 inline-block transition-all duration-200" style={{ color: "#3D6648" }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest pb-2 border-b border-green-200" style={{ color: "#1A3020" }}>
              Categories
            </h4>
            <ul className="space-y-3 text-sm font-light" style={{ color: "#3D6648" }}>
              <li>Essential Powders</li>
              <li>Speciality Masalas</li>
              <li>Traditional Breakfast Blends</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest pb-2 border-b border-green-200" style={{ color: "#1A3020" }}>
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span style={{ color: "#3D6648" }}>Kerala, India</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+917025440117" className="hover:text-green-600 transition" style={{ color: "#3D6648" }}>
                  +91 70254 40117
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:tastyrootz@gmail.com" className="hover:text-green-600 transition" style={{ color: "#3D6648" }}>
                  tastyrootz@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-green-200 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light" style={{ color: "#4DB860" }}>
          <p>© {currentYear} Tasty Rootz. All Rights Reserved. Prepared with pure traditional love 🌿</p>
          <div className="flex gap-6">
            <span className="hover:text-green-700 cursor-pointer transition">Terms of Service</span>
            <span className="hover:text-green-700 cursor-pointer transition">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
