"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function LoginModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex items-center justify-center px-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-white/15 
                         bg-white/10 backdrop-blur-xl shadow-2xl p-6 sm:p-8"
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-lg hover:bg-white/10 transition"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Header */}
              <h2 className="text-2xl font-bold text-white text-center mb-2">
                Welcome Back
              </h2>
              <p className="text-sm text-white/70 text-center mb-6">
                Login to continue your GCIMS journey
              </p>

              {/* Form */}
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 
                             border border-white/15 text-white placeholder-white/60 
                             focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 
                             border border-white/15 text-white placeholder-white/60 
                             focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-medium
                             bg-linear-to-r from-primary to-cyan-400
                             text-primary-foreground hover:opacity-90
                             transition-all glow-cyan"
                >
                  Login
                </button>
              </form>

              {/* Footer */}
              <p className="mt-5 text-center text-sm text-white/60">
                Don’t have an account?{" "}
                <span className="text-cyan-400 hover:underline cursor-pointer">
                  Get Started
                </span>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
