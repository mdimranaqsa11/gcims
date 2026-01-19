"use client";

import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Star,
  Clock,
  Award,
  Users,
  ChevronRight,
  BookOpen,
  Heart,
  Brain,
  Activity,
  Pill,
  Stethoscope,
  Microscope,
  X,
} from "lucide-react";
import { allCourses } from "@/data/coursesDate";
import Link from "next/link";

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { name: "All", icon: BookOpen },
    { name: "Cardiology", icon: Heart },
    { name: "Critical Care", icon: Activity },
    { name: "Emergency Medicine", icon: Stethoscope },
    { name: "Diabetes", icon: Pill },
    { name: "Neurology", icon: Brain },
    { name: "Gastroenterology", icon: Microscope },
  ];

  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  const courses = allCourses;

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "All" || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="relative min-h-screen sm:py-34 py-23">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gradient animate-gradient">
            Explore Our Courses
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
            Advance your medical career with AI-powered fellowship programs and
            CME-accredited courses.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
            {/* Search */}

            {/* Filter Button (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center justify-center gap-2 px-4 py-3 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-sm">Filters</span>
            </button>
          </div>

          {/* Category Tabs (Desktop) */}
          <div className="hidden sm:flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all text-sm ${
                    selectedCategory === cat.name
                      ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50"
                      : "backdrop-blur-xl bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="sm:hidden mt-4 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category */}
              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-2 uppercase">Category</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.name}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs ${
                          selectedCategory === cat.name
                            ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-400"
                            : "bg-white/5 border border-white/10 text-gray-400"
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Level */}
              <div>
                <p className="text-xs text-gray-400 mb-2 uppercase">Level</p>
                <div className="flex flex-wrap gap-2">
                  {levels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-3 py-2 rounded-lg text-xs ${
                        selectedLevel === level
                          ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-400"
                          : "bg-white/5 border border-white/10 text-gray-400"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-gray-400">
          Showing{" "}
          <span className="text-white font-semibold">
            {filteredCourses.length}
          </span>{" "}
          courses
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group relative rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(145deg, hsl(230 18% 12% / 0.8) 0%, hsl(230 22% 8% / 0.9) 100%)",
                backdropFilter: "blur(20px)",
                border: "1px solid hsl(230 15% 25% / 0.4)",
                boxShadow: "0 10px 40px hsl(230 50% 3% / 0.6)",
                height: "auto",
              }}
            >
              {/* Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ filter: "brightness(0.85) saturate(1.1)" }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 0%, transparent 40%, hsl(230 25% 5% / 0.95) 100%)",
                  }}
                />

                {/* Level Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 text-xs font-semibold">
                  {course.level}
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5">
                {/* Category */}
                <p className="text-[10px] sm:text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-2">
                  {course.category}
                </p>

                {/* Title */}
                <h3 className="font-black text-sm sm:text-base md:text-lg text-white mb-3 leading-tight line-clamp-2">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-400 mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-3 mb-4 text-xs">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-cyan-300 text-cyan-300" />
                    <span className="text-white font-semibold">
                      {course.rating}
                    </span>
                    <span className="text-gray-400">({course.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Users className="w-3 h-3" />
                    <span>{course.students}</span>
                  </div>
                </div>

                {/* Duration & CME */}
                <div className="flex items-center gap-3 mb-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    <span>{course.cme}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Course Fee</p>
                    <p className="text-lg sm:text-xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      {course.price}
                    </p>
                  </div>
                  <Link
                    href={`/coursesDetail/${course.id}`}
                    className="flex items-center gap-1 px-3 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-cyan-500/50"
                  >
                    View
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Link>
                </div>
              </div>

              {/* Hover Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl sm:rounded-2xl"
                style={{
                  boxShadow:
                    "inset 0 0 80px hsl(192 85% 55% / 0.15), 0 0 50px hsl(192 85% 55% / 0.25)",
                }}
              />
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12 sm:py-20">
            <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg sm:text-xl font-bold text-gray-400 mb-2">
              No courses found
            </h3>
            <p className="text-sm text-gray-500">
              Try adjusting your filters or search query
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
