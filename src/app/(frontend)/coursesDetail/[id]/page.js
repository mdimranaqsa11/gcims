"use client";

import { useState, useMemo } from "react";
import {
  Clock,
  Award,
  Star,
  BookOpen,
  Users,
  CheckCircle2,
  FileText,
  GraduationCap,
  TrendingUp,
  Microscope,
  ChevronRight,
  Bookmark,
  Share2,
} from "lucide-react";
import { useParams } from "next/navigation";
import { allCourses } from "@/data/coursesDate";

export default function CourseDetailsPage() {
  const params = useParams();
  const courseId = params.id;
  const [isBookmarked, setIsBookmarked] = useState(false);

  const course = useMemo(() => {
    return allCourses.find((item) => item.id === Number(courseId));
  }, [courseId, allCourses]);

  const stats = [
    { icon: Clock, label: "Learning Hours", value: "0" },
    { icon: Award, label: "CPD/CME Points", value: course.cme },
    { icon: GraduationCap, label: "Courses Completed", value: course.duration },
  ];

  const specialties = [
    { icon: Microscope, name: "Cardiology", active: true },
    { icon: Microscope, name: "Critical Care" },
    { icon: Microscope, name: "Emergency Medicine" },
    { icon: Microscope, name: "Internal Medicine" },
    { icon: Microscope, name: "Diabetes Care" },
  ];

  const careerProgression = [
    {
      number: "1",
      title: "Certificate in Clinical Cardiology",
      icon: FileText,
    },
    {
      number: "2",
      title: "Fellowship in Clinical Cardiology",
      icon: Award,
      active: true,
    },
    {
      number: "3",
      title: "Advanced Cardiac Interventions",
      icon: TrendingUp,
    },
  ];

  const eligibility = [
    "MBBS, MD, MS, or DNB",
    "Practicing Cardiologists",
    "General Physicians",
    "Medical Residents",
  ];

  const pedagogyFeatures = [
    {
      title: "AI-Powered Learning",
      description:
        "Personalized learning paths with adaptive assessments and real-time progress tracking.",
    },
    {
      title: "Case-Based Methodology",
      description:
        "Interactive case studies and virtual simulations for practical skill development.",
    },
    {
      title: "Globally Accredited",
      description:
        "Recognized by TIAMA, CPD Standards, and international medical bodies.",
    },
  ];

  const faculty = [
    {
      name: "PROF Dr. Mohamed Khalid",
      title: "Program Coordinator, South Africa",
    },
    {
      name: "Prof. Michael Chen",
      title: "International Faculty & Coordinator",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section - Fully Responsive */}
      <div className="relative h-60 sm:h-70 md:h-100 lg:h-120 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.3)" }}
        />
        {/* <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" /> */}

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 md:pb-12 w-full">
            <p className="text-xs sm:text-sm text-cyan-400 font-semibold mb-2 sm:mb-3 uppercase tracking-wider">
              Advanced Fellowship Program
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-2 sm:mb-3 md:mb-4">
              {course.title}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-3xl mb-3 sm:mb-4 md:mb-6">
              {course.subtitle}
            </p>

            {/* Course Meta - Responsive */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-cyan-400" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-cyan-400" />
                <span>{course.cpdPoints} CPD Points</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-cyan-400 fill-cyan-400" />
                <span>{course.medvarsityPoints} Points</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8">
          {/* Left Sidebar - Fully Responsive */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6">
            {/* My Stats */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 backdrop-blur-xl bg-white/5 border border-white/10">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-400 mb-4 sm:mb-6 uppercase tracking-wider">
                My Stats
              </h3>
              <div className="space-y-4 sm:space-y-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-2 sm:gap-3">
                    <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                    <div>
                      <p className="text-lg sm:text-xl md:text-2xl font-bold">
                        {stat.value}
                      </p>
                      <p className="text-[10px] sm:text-xs text-gray-400">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 backdrop-blur-xl bg-white/5 border border-white/10">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-400 mb-3 sm:mb-4 uppercase tracking-wider">
                Specialties
              </h3>
              <div className="space-y-2">
                {specialties.map((specialty, idx) => (
                  <button
                    key={idx}
                    className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 md:py-3 rounded-lg transition-all text-xs sm:text-sm ${
                      specialty.active
                        ? "bg-cyan-500/20 border border-cyan-400/50 text-white"
                        : "hover:bg-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    <specialty.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>{specialty.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content - Fully Responsive */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 md:space-y-8">
            {/* Overview */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 backdrop-blur-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cyan-400" />
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                  Overview
                </h2>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed mb-3 sm:mb-4 md:mb-6">
                {course.description}
              </p>
              <button className="text-cyan-400 hover:text-cyan-300 transition-colors text-xs sm:text-sm md:text-base font-semibold flex items-center gap-1 sm:gap-2">
                Read More <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>

            {/* Accreditation Partners - Responsive */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 backdrop-blur-xl bg-white/5 border border-white/10">
              <h2 className="text-base sm:text-lg md:text-xl font-bold mb-4 sm:mb-6 text-center uppercase tracking-wider text-gray-400">
                Accreditation Partners
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div className="flex items-center justify-center bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
                  <img
                    src="/images/TIAMA-Accreditation-CPD.png"
                    alt="TIAMA"
                    className="w-24 sm:w-32 md:w-40 lg:w-44 h-auto object-contain"
                  />
                </div>
                <div className="flex items-center justify-center bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
                  <img
                    src="/images/TIAMA-Branding-logo.png"
                    alt="CPD"
                    className="w-24 sm:w-32 md:w-40 lg:w-44 h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Eligibility - Responsive */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 backdrop-blur-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cyan-400" />
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                  Eligibility
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                {eligibility.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-xs sm:text-sm md:text-base text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pedagogy - Responsive */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 backdrop-blur-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-cyan-400" />
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                  Pedagogy
                </h2>
              </div>
              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                {pedagogyFeatures.map((feature, idx) => (
                  <div key={idx} className="flex gap-2 sm:gap-3 md:gap-4">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div>
                      <h3 className="font-semibold text-white mb-1 sm:mb-2 text-xs sm:text-sm md:text-base">
                        {feature.title}
                      </h3>
                      <p className="text-[10px] sm:text-xs md:text-sm text-gray-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Faculty - Responsive */}
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 backdrop-blur-xl bg-white/5 border border-white/10">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 md:mb-6">
                Faculty & Experts
              </h2>
              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                {faculty.map((member, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 transition-all"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-xs sm:text-sm md:text-base truncate">
                        {member.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs md:text-sm text-gray-400 truncate">
                        {member.title}
                      </p>
                    </div>
                    <button className="text-cyan-400 hover:text-cyan-300 text-[10px] sm:text-xs md:text-sm font-semibold flex items-center gap-1 flex-shrink-0">
                      View <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Fully Responsive */}
          <div className="lg:col-span-3">
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 backdrop-blur-xl bg-white/5 border border-white/10 lg:sticky lg:top-24">
              <h3 className="text-sm sm:text-base font-bold mb-3 sm:mb-4 md:mb-6">
                Your Career Progression
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mb-4 sm:mb-6">
                See how this course fits into your learning journey.
              </p>
              <div className="space-y-2 sm:space-y-3 md:space-y-4 mb-4 sm:mb-6 md:mb-8">
                {careerProgression.map((c, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl transition-all ${
                      c.active
                        ? "bg-cyan-500/20 border border-cyan-400/50"
                        : "bg-white/5 border border-white/10"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center ${
                        c.active ? "bg-cyan-400 text-black" : "bg-white/10"
                      }`}
                    >
                      <c.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-400">
                        COURSE {c.number}
                      </p>
                      <p className="text-[10px] sm:text-xs md:text-sm font-semibold truncate">
                        {c.title}
                      </p>
                    </div>
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
                  </div>
                ))}
              </div>

              <div className="space-y-2 sm:space-y-3 md:space-y-4">
                <div className="text-xs sm:text-sm text-gray-400">
                  Course Fee
                </div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {course.price}
                </div>

                <div className="flex gap-2 sm:gap-3">
                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={`flex-1 px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl border transition-all ${
                      isBookmarked
                        ? "border-cyan-400 bg-cyan-400/20 text-cyan-400"
                        : "border-white/20 hover:border-cyan-400/50"
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mx-auto ${isBookmarked ? "fill-cyan-400" : ""}`}
                    />
                  </button>
                  <button className="flex-1 px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl border border-white/20 hover:border-cyan-400/50 transition-all">
                    <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mx-auto" />
                  </button>
                </div>

                <button className="w-full py-2.5 sm:py-3 md:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition-all font-bold text-xs sm:text-sm md:text-base shadow-lg shadow-cyan-500/50">
                  Add to Cart
                </button>

                <button className="w-full py-2.5 sm:py-3 md:py-4 rounded-xl sm:rounded-2xl border border-white/20 hover:border-cyan-400/50 hover:bg-white/5 transition-all text-xs sm:text-sm md:text-base">
                  Request a Callback
                </button>
              </div>

              {/* Resources - Responsive */}
              <div className="mt-4 sm:mt-6 md:mt-8 pt-4 sm:pt-6 md:pt-8 border-t border-white/10">
                <h3 className="text-xs sm:text-sm font-bold mb-2 sm:mb-3 md:mb-4">
                  Resources
                </h3>
                <button className="w-full flex items-center justify-between p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl bg-white/5 hover:bg-white/10 transition-all text-xs sm:text-sm">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
                    <span>View Sample Certificate</span>
                  </div>
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
