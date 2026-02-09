"use client";

import React from "react";
import {
  GraduationCap,
  BookOpen,
  Award,
  Users,
  Microscope,
  Stethoscope,
  Brain,
} from "lucide-react";

const Faculty = () => {
  const facultyMembers = [
    {
      icon: GraduationCap,
      name: "PROF Dr. Devid Rodriguez",
      degrees: "MBBS, MD",
      position: "Chairman",
      description:
        "As Chairman, Prof. Dr. Devid Rodriguez has been the guiding force behind GCIMS's global reputation for excellence.",
      studentsCount: "450",
      label: "Students",
    },
    {
      icon: BookOpen,
      name: "PROF Dr. James Carteron",
      degrees: "MBBCH, MPH, MRCP, FRCP",
      position: "Director",
      description:
        "As Director, Prof. Dr. James Carteron brings an international perspective to GCIMS's academic excellence.",
      studentsCount: "380",
      label: "Students",
    },
    {
      icon: Award,
      name: "PROF Dr. Mohamed Khalid",
      degrees: "MBBCH, MD, CCST, FRCR",
      position: "Program Coordinator",
      description:
        "As Program Coordinator, Prof. Dr. Mohamed Khalid ensures that every program at GCIMS delivers practical knowledge grounded in science.",
      studentsCount: "290",
      label: "Students",
    },
    {
      icon: Users,
      name: "Prof. Michael Chen",
      degrees: "MBBS, MD, MRCP, (Derm)",
      position: "International Faculty & Coordinator",
      description:
        "As an International Faculty & Coordinator, Prof. Michael Chen brings a wealth of global experience and academic expertise to GCIMS.",
      studentsCount: "520",
      label: "Students",
    },
    {
      icon: Microscope,
      name: "Dr. Anu Aggarwal",
      degrees: "MBBS, DTCD, DNB",
      position: "Pulmonologist",
      description:
        "As a Pulmonologist, Dr. Anu Aggarwal specializes in respiratory medicine, bringing extensive expertise in diagnosing and treating pulmonary disorders.",
      studentsCount: "340",
      label: "Students",
    },
    {
      icon: Stethoscope,
      name: "Dr. Prerit Agarwal",
      degrees: "MBBS, MS, M.CH (CTVS)",
      position: "Senior Cardio Thoracic Surgeon",
      description:
        "As Senior Cardio Thoracic Surgeon, Dr. Prerit Agarwal brings exceptional surgical expertise and commitment to advancing cardiovascular medicine.",
      studentsCount: "410",
      label: "Students",
    },
    {
      icon: Brain,
      name: "Mr. Waquar Ahmad",
      degrees: "Moscow, Russia",
      position: "International Coordinator",
      description:
        "As International Coordinator, Mr. Waquar Ahmad facilitates global partnerships and ensures seamless coordination of international programs at GCIMS.",
      studentsCount: "365",
      label: "Students",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto mt-16 sm:mt-20 md:mt-24 lg:mt-32 mb-12">
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16 md:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">
            Our Distinguished Faculty
          </span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
          World-renowned medical professionals dedicated to shaping the future
          of integrative healthcare education
        </p>
      </div>

      {/* Faculty Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {facultyMembers.map((faculty, index) => {
          const IconComponent = faculty.icon;
          return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-7 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 overflow-hidden"
              style={{
                animationDelay: `${index * 80}ms`,
                animation: "fadeInScale 0.6s ease-out forwards",
                opacity: 0,
              }}
            >
              {/* Animated Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Top Corner Accent */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500" />

              {/* Icon Badge */}
              <div className="relative mb-5 flex justify-between items-start">
                <div className="inline-flex p-3 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 rounded-xl border border-cyan-500/20 group-hover:border-cyan-500/40 group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">
                  <IconComponent className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                </div>
              </div>

              {/* Faculty Info */}
              <div className="relative space-y-3">
                {/* Name */}
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors duration-300 leading-tight">
                  {faculty.name}
                </h3>

                {/* Degrees */}
                <p className="text-cyan-400 text-xs sm:text-sm font-medium tracking-wide">
                  {faculty.degrees}
                </p>

                {/* Position */}
                <div className="inline-block px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                  <p className="text-cyan-300 text-xs sm:text-sm font-semibold">
                    {faculty.position}
                  </p>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed pt-2 group-hover:text-gray-300 transition-colors duration-300">
                  {faculty.description}
                </p>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              {/* Side Accent Line */}
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-cyan-500/50 via-cyan-400 to-cyan-500/50 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
            </div>
          );
        })}
      </div>

      {/* Bottom Info Card */}
      <div className="mt-12 sm:mt-16 text-center">
        <div className="inline-block bg-gradient-to-r from-gray-900 to-black border border-cyan-500/20 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/40 transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/30">
                <Users className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">12,000+</div>
                <div className="text-sm text-gray-400">
                  Total Students Taught
                </div>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-gray-700" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/30">
                <Award className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">5+</div>
                <div className="text-sm text-gray-400">Years of Excellence</div>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-gray-700" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/30">
                <GraduationCap className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">7</div>
                <div className="text-sm text-gray-400">
                  Expert Faculty Members
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Faculty;
