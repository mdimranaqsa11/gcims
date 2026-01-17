"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function TopCourseCards() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const courses = [
    {
      id: 1,
      title: "Fellowship in Critical Care Medicine",
      image: "/images/Care Medicine.png",
      rating: 4.3,
      reviews: "2.4K",
    },
    {
      id: 2,
      title: "Fellowship in Clinical Cardiology",
      image: "/images/clinical cardilogy.png",
      rating: 4.8,
      reviews: "1.8K",
    },
    {
      id: 3,
      title: "AI and Future of Robotic Surgery",
      image: "/images/future of rebote.png",
      rating: 4.9,
      reviews: "3.1K",
    },
    {
      id: 4,
      title: "Fellowship in Emergency Medicine",
      image: "/images/emergency-medicin.png",
      rating: 4.1,
      reviews: "4.2K",
    },
    {
      id: 5,
      title: "Fellowship in Diabetes Mellitus",
      image: "/images/Diabetes Care Consultation.png",
      rating: 4.1,
      reviews: "4.2K",
    },
    {
      id: 6,
      title: "Fellowship in Gastroenterology",
      image: "/images/Gastroenterology Consultation.png",
      rating: 4.1,
      reviews: "4.2K",
    },
    {
      id: 7,
      title: "Fellowship in Gyn & Obs",
      image: "/images/gyno.png",
      rating: 4.1,
      reviews: "4.2K",
    },
    {
      id: 8,
      title: "Fellowship in Psychosomatic & C-L Psychiatry",
      image: "/images/sycology.png",
      rating: 4.1,
      reviews: "4.2K",
    },
  ];

  return (
    <section className="py-10 sm:py-12 md:py-14 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-card/20 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6 mb-1"
        >
          <div>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light mb-3 sm:mb-4"
            >
              <Zap className="w-3 h-3 text-primary" />
              <span className="text-xs font-medium text-muted-foreground">
                Explore Programs
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-2xl sm:text-2xl md:text-3xl lg:text-[2rem] font-black sm:mb-8 text-gray-900 dark:text-white"
              data-testid="text-courses-title"
            >
              Explore All Learning Opportunities
            </motion.h2>
          </div>
          <motion.p
            variants={fadeInUp}
            className="text-muted-foreground max-w-md md:text-right text-sm sm:text-base sm:mb-0 mb-6"
          >
            Curated courses from leading institutions, designed for your
            specialty.
          </motion.p>
        </motion.div>
        {/* Course Cards Grid - Responsive */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-x-6 lg:gap-y-8"
        >
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className={`group relative rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.03] ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${idx * 100}ms`,
                background:
                  "linear-gradient(145deg, hsl(230 18% 12% / 0.8) 0%, hsl(230 22% 8% / 0.9) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid hsl(230 15% 25% / 0.4)",
                boxShadow:
                  "0 10px 40px hsl(230 50% 3% / 0.6), 0 0 0 1px hsl(192 85% 55% / 0.05)",
                height: "400px",
              }}
              data-testid={`card-course-${course.id}`}
            >
              {/* Course Image with Gradient Overlay */}
              <div className="relative h-full overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{
                    filter: "brightness(0.85) saturate(1.1)",
                  }}
                />

                {/* Premium Gradient Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 0%, transparent 40%, hsl(230 25% 5% / 0.8) 75%, hsl(230 25% 5% / 0.98) 100%)",
                  }}
                />
              </div>

              {/* Content Section - Bottom Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">
                {/* Course Title */}
                <h3
                  className="font-black text-[20px] text-white mb-3 sm:mb-4 leading-tight"
                  style={{
                    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
                  }}
                >
                  {course.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4 sm:mb-5 md:mb-6">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-cyan-300 text-cyan-300" />
                  <span className="font-bold text-white text-sm sm:text-base">
                    {course.rating}
                  </span>
                  <span className="text-slate-300 text-xs sm:text-sm">
                    ({course.reviews})
                  </span>
                </div>

                {/* Buy Now Button */}
                <button
                  className="
    relative overflow-hidden
    w-full py-2.5 sm:py-3 rounded-full
    text-white text-xs sm:text-sm font-semibold
    tracking-wide

    backdrop-blur-2xl
    bg-white/10
    border border-white/20

    shadow-[0_20px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)]

    transition-all duration-300 ease-out
    hover:scale-[1.04]
    active:scale-[0.97]
    hover:border-white/35
  "
                >
                  {/* Light Refraction Layer */}
                  <span
                    className="
      pointer-events-none
      absolute inset-0
      bg-linear-to-b
      from-white/40 via-white/10 to-transparent
      opacity-30
    "
                  />

                  {/* Edge Highlight */}
                  <span
                    className="
      pointer-events-none
      absolute inset-0
      rounded-full
      ring-1 ring-white/30
    "
                  />

                  {/* Text */}
                  <span className="relative z-10">View Details</span>
                </button>
              </div>

              {/* Hover Glow Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl sm:rounded-2xl"
                style={{
                  boxShadow:
                    "inset 0 0 80px hsl(192 85% 55% / 0.15), 0 0 50px hsl(192 85% 55% / 0.25)",
                }}
              />
            </div>
          ))}
        </motion.div>

        {/* View All Button */}
        <div
          className={`text-center mt-12 sm:mt-14 md:mt-16 transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <button
            className="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105"
            style={{
              background:
                "linear-gradient(145deg, hsl(230 18% 14% / 0.95) 0%, hsl(230 22% 10% / 0.98) 100%)",
              border: "1px solid hsl(230 15% 25% / 0.6)",
              boxShadow:
                "0 8px 30px hsl(230 50% 3% / 0.6), inset 0 1px 0 hsl(0 0% 100% / 0.05)",
              color: "white",
            }}
            data-testid="button-viewall"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default TopCourseCards;
