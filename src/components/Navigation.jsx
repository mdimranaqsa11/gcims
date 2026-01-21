"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import LoginModal from "@/components/LoginModal";

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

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
            <Link href={"/"} className="flex items-center gap-2 sm:gap-3">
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
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {[
                { name: "Courses", link: "/courses" },
                { name: "About", link: "/about" },
                { name: "Research", link: "/Research" },
                { name: "Contact", link: "/Contact" },
              ].map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all duration-200"
                >
                  {item.name}
                </Link>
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
                onClick={() => setIsLoginOpen(true)}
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
                  {[
                    { name: "Courses", link: "/courses" },
                    { name: "About", link: "/about" },
                    { name: "Research", link: "/Research" },
                    { name: "Contact", link: "/Contact" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      href={item.link}
                      variants={itemVariants}
                      className="block px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all duration-200 mb-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
        />
      </div>
    </motion.nav>
  );
}

export default Navigation;
