"use client";

import { useState } from "react";
import {
  Heart,
  HeartPulse,
  Star,
  Clock,
  Award,
  Users,
  ThumbsUp,
  Eye,
  Share2,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Play,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { CMECardCourses } from "@/data/coursesDate";
import { useMemo } from "react";
import { useParams } from "next/navigation";

export default function CMECourseDetailPage() {
  const params = useParams();
  const courseId = params.id;
  const [isBookmarked, setIsBookmarked] = useState(false);

  const course = useMemo(() => {
    return CMECardCourses.find((item) => item.id === Number(courseId));
  }, [courseId, CMECardCourses]);

  // Find course by ID
  // const courseNot = CMECardCourses.find((c) => c.id === courseId);

  // if (!courseNot) {
  //   return <div>Course not found</div>;
  // }

  const Icon = course.icon;

  const stats = [
    { icon: Clock, label: "Learning Hours", value: "0" },
    { icon: Award, label: "CPD/CME Points", value: course.cme },
    { icon: GraduationCap, label: "Courses Completed", value: course.duration },
  ];

  const specialties = [
    { name: "Diabetes mellitus", active: false },
    { name: "Intensive care", active: false },
    { name: "Cardiology", active: course.category === "Cardiology" },
    { name: "Internal medicine", active: false },
    { name: "Gynecology and Obstetrics", active: course.category === "PCOD" },
  ];

  const relatedCourses = CMECardCourses.filter((c) => c.id !== course.id);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Banner with linear */}
      <div className="relative h-60 sm:h-70 md:h-100 lg:h-120 overflow-hidden">
        <img
          src={course.detailImage}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 md:hidden block">
            {/* Video Player */}
            <div className="rounded-xl sm:rounded-2xl overflow-hidden backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="relative aspect-video bg-black">
                <iframe
                  src={course.youTubeIframe}
                  title={course.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Video Footer with Instructor */}
              <div className="p-4 sm:p-6 flex items-center gap-4 border-t border-white/10">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-cyan-500 to-cyan-500 flex items-center justify-center">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-slate-900">
                    <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-base sm:text-lg">
                    {course.instructor}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400">
                    {course.instructorTitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="rounded-xl sm:rounded-2xl p-5 sm:p-6 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="grid grid-cols-4 gap-4">
                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all">
                  <ThumbsUp className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.likes}
                    </p>
                    <p className="text-xs text-gray-400">Likes</p>
                  </div>
                </button>

                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all">
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.views}
                    </p>
                    <p className="text-xs text-gray-400">Views</p>
                  </div>
                </button>

                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all">
                  <Share2 className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.shares}
                    </p>
                    <p className="text-xs text-gray-400">Shares</p>
                  </div>
                </button>

                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all"
                >
                  <Bookmark
                    className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      isBookmarked
                        ? "fill-cyan-400 text-cyan-400"
                        : "text-gray-400"
                    }`}
                  />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.favorites}
                    </p>
                    <p className="text-xs text-gray-400">Favorites</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Case Description */}
            <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-cyan-400" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Case description
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                {course.caseDescription}
              </p>
              <button className="text-cyan-400 hover:text-cyan-300 text-sm sm:text-base font-semibold flex items-center gap-2 transition-colors">
                Read More <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Case Summary */}
            <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-cyan-400" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Case summary
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                {course.caseSummary}
              </p>
              <button className="text-cyan-400 hover:text-cyan-300 text-sm sm:text-base font-semibold flex items-center gap-2 transition-colors">
                Read More <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* My Statistics */}
            <div className="rounded-xl sm:rounded-2xl p-5 sm:p-6 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <h3 className="text-sm font-semibold text-gray-400 mb-6 uppercase tracking-wider">
                My Statistics
              </h3>
              <div className="space-y-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <stat.icon className="w-5 h-5 text-yellow-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {stat.value}
                      </p>
                      <p className="text-xs text-gray-400">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <div className="rounded-xl sm:rounded-2xl p-5 sm:p-6 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                Specialties
              </h3>
              <div className="space-y-2">
                {specialties.map((specialty, idx) => (
                  <button
                    key={idx}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all text-sm ${
                      specialty.active
                        ? "bg-cyan-500/20 border border-cyan-400/50 text-white"
                        : "hover:bg-white/5 text-gray-400"
                    }`}
                  >
                    {specialty.name}
                  </button>
                ))}
                <button className="w-full text-center px-4 py-3 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                  Load More
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 md:block hidden">
            {/* Video Player */}
            <div className="rounded-xl sm:rounded-2xl overflow-hidden backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="relative aspect-video bg-black">
                <iframe
                  src={course.youTubeIframe}
                  title={course.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Video Footer with Instructor */}
              <div className="p-4 sm:p-6 flex items-center gap-4 border-t border-white/10">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-cyan-500 to-cyan-500 flex items-center justify-center">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-slate-900">
                    <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-base sm:text-lg">
                    {course.instructor}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400">
                    {course.instructorTitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="rounded-xl sm:rounded-2xl p-5 sm:p-6 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="grid grid-cols-4 gap-4">
                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all">
                  <ThumbsUp className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.likes}
                    </p>
                    <p className="text-xs text-gray-400">Likes</p>
                  </div>
                </button>

                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all">
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.views}
                    </p>
                    <p className="text-xs text-gray-400">Views</p>
                  </div>
                </button>

                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all">
                  <Share2 className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.shares}
                    </p>
                    <p className="text-xs text-gray-400">Shares</p>
                  </div>
                </button>

                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-all"
                >
                  <Bookmark
                    className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      isBookmarked
                        ? "fill-cyan-400 text-cyan-400"
                        : "text-gray-400"
                    }`}
                  />
                  <div className="text-center">
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {course.favorites}
                    </p>
                    <p className="text-xs text-gray-400">Favorites</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Case Description */}
            <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-cyan-400" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Case description
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                {course.caseDescription}
              </p>
              <button className="text-cyan-400 hover:text-cyan-300 text-sm sm:text-base font-semibold flex items-center gap-2 transition-colors">
                Read More <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Case Summary */}
            <div className="rounded-xl sm:rounded-2xl p-6 sm:p-8 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-cyan-400" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Case summary
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                {course.caseSummary}
              </p>
              <button className="text-cyan-400 hover:text-cyan-300 text-sm sm:text-base font-semibold flex items-center gap-2 transition-colors">
                Read More <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quiz CTA */}
            <div className="rounded-xl sm:rounded-2xl p-6 bg-linear-to-br from-cyan-600 to-cyan-500 text-center">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
                Take the quiz and get a certificate
              </h3>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {course.cme} CME points
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {course.students} points
                  </span>
                </div>
              </div>
              <button className="w-full py-3 bg-white text-cyan-600 font-bold rounded-lg hover:bg-gray-100 transition-all">
                Start Quiz
              </button>
            </div>

            {/* Related Courses */}
            <div className="rounded-xl sm:rounded-2xl p-5 sm:p-6 backdrop-blur-xl bg-linear-to-br from-slate-900/90 to-slate-800/90 border border-white/10">
              <h3 className="text-base sm:text-lg font-bold text-white mb-6">
                Related courses
              </h3>
              <div className="space-y-4">
                {relatedCourses.map((related, idx) => {
                  const RelatedIcon = related.icon;
                  return (
                    <div
                      key={idx}
                      className="group p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/50 transition-all cursor-pointer"
                    >
                      <div className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg bg-linear-to-br from-cyan-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                          <RelatedIcon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-cyan-400 font-semibold uppercase mb-1">
                            Related Courses
                          </p>
                          <h4 className="text-sm font-bold text-white mb-2 line-clamp-2">
                            {related.title}
                          </h4>
                          <p className="text-xs text-gray-400 line-clamp-2">
                            {related.description}
                          </p>
                          <button className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 mt-2">
                            See details <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
