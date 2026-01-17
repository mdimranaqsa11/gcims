"use client";

import React from "react";
import {
  Heart,
  HeartPulse,
  Zap,
  Clock,
  Award,
  Users,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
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

function CMEcard() {
  const courses = [
    {
      id: 1,
      icon: Heart,
      category: "The Heart",
      title: "The Heart, Challenges & Integrated Approaches",
      duration: "10 hours",
      credits: "10 CME",
      level: "Advanced",
      students: "1.4K",
      imgurl: "/images/heartElement.png",
    },
    {
      id: 2,
      icon: HeartPulse,
      category: "PCOD",
      title: "Understanding Polycystic Ovarian Disease (PCOD)",
      duration: "8 hours",
      credits: "8 CME",
      level: "Intermediate",
      students: "1.8K",
      imgurl: "/images/Female Reproductive System.png",
    },
  ];
  return (
    <section className="py-10 sm:py-12 md:py-14 relative">
      <div className="absolute inset-0 bg-linear-to-b from-background via-card/20 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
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
                Discussions Programs
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-xl sm:text-2xl md:text-3xl lg:text-[2rem] font-black sm:mb-8 text-gray-900 dark:text-white"
              data-testid="text-courses-title"
            >
              Related Case Discussions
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

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
        >
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                variants={fadeInUp}
                className="group relative p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl glass-card border-gradient cursor-pointer hover:scale-[1.02] transition-transform duration-300 flex flex-col sm:flex-row justify-between gap-4 sm:gap-0"
                data-testid={`card-course-${course.id}`}
              >
                <div className="w-full sm:w-[60%]">
                  <div className="flex items-start justify-between mb-4 sm:mb-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/10 group-hover:border-primary/30 transition-colors">
                      <Icon
                        className="w-4 h-4 sm:w-5 sm:h-5 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-muted-foreground border border-white/5">
                      {course.level}
                    </span>
                  </div>

                  <p className="text-[10px] text-primary font-semibold uppercase tracking-widest mb-2">
                    {course.category}
                  </p>
                  <h3 className="font-display text-base font-semibold mb-4 sm:mb-5 leading-snug group-hover:text-gradient transition-colors duration-300">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-3 sm:gap-4 text-xs text-muted-foreground mb-3 sm:mb-4">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary/60" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-primary/60" />
                      <span>{course.credits}</span>
                    </div>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Users className="w-3.5 h-3.5" />
                      <span>{course.students} enrolled</span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </div>
                <div className="w-full sm:w-[40%] flex justify-center items-center">
                  <img
                    src={course.imgurl}
                    alt="The Heart"
                    className="w-32 sm:w-36 md:w-40 lg:w-[150px]"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default CMEcard;
