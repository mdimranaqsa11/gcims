"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    open: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
    closed: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    closed: {
      opacity: 0,
      x: -20,
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-2 sm:mx-4 mt-2 sm:mt-4">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-3.5 rounded-xl sm:rounded-2xl glass overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-15 md:h-15 glow-cyan-lg overflow-hidden rounded-full bg-white flex items-center justify-center">
                <img
                  src="/images/gcimsLogo.png"
                  alt="logo"
                  className="w-full h-full"
                />
              </div>
              <span
                className="text-sm sm:text-base md:text-lg font-black tracking-tight text-gradient animate-gradient"
                data-testid="logo-text"
              >
                G.C.I.M.S
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {["Courses", "About", "Research", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all duration-200"
                  data-testid={`nav-${item.toLowerCase()}`}
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
              <button
                className="hidden sm:block px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="button-signin"
              >
                Sign In
              </button>
              <button
                className="px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-lg sm:rounded-xl bg-linear-to-r from-primary to-cyan-400 text-primary-foreground text-xs sm:text-sm font-medium hover:opacity-90 transition-all glow-cyan shimmer"
                data-testid="button-getstarted"
              >
                Get Started
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial="closed"
                animate="open"
                exit="closed"
                variants={menuVariants}
                className="lg:hidden overflow-hidden"
              >
                <motion.div
                  variants={stagger}
                  className="py-4 border-t border-white/5 mt-3"
                >
                  {["Courses", "About", "Research", "Contact"].map((item) => (
                    <motion.a
                      key={item}
                      href="#"
                      variants={itemVariants}
                      className="block px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all duration-200 mb-1"
                      data-testid={`nav-mobile-${item.toLowerCase()}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </motion.a>
                  ))}

                  {/* Mobile Sign In Button */}
                  <motion.button
                    variants={itemVariants}
                    className="block w-full text-left px-4 py-3 mt-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all duration-200 sm:hidden"
                    data-testid="button-signin-mobile"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navigation;
