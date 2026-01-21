"use client";

import React from "react";

function Footer() {
  return (
    <footer className="py-8 sm:py-10 md:py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="flex items-center gap-3">
            <span
              className="text-xl sm:text-2xl font-black tracking-tight text-gradient animate-gradient"
              data-testid="footer-logo"
            >
              G.C.I.M.S
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm text-muted-foreground/60">
            {[
              { name: "Privacy", link: "/privacy-policy" },
              { name: "Terms", link: "/terms-conditions" },
              { name: "Contact", link: "/Contact" },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          <p
            className="text-xs text-muted-foreground/40 text-center md:text-left"
            data-testid="footer-copyright"
          >
            © 2026 gcims.org All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
