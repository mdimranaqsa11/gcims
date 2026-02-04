"use client";

import React from "react";
import { Trophy, Award, Star, GraduationCap } from "lucide-react";

const HonoraryDoctorate = () => {
  const awards = [
    {
      id: 1,
      icon: Trophy,
      title: "Honorary Doctorate (D.Sc.)",
      subtitle: "Doctor of Science - Honoris Causa",
      description:
        "Recognizing exceptional contributions to medical science, research, and healthcare innovation. Awarded to distinguished medical professionals who have demonstrated excellence in their field.",
      eligibility: [
        "Minimum 15+ years of medical practice",
        "Significant contributions to medical research",
        "Published papers in recognized medical journals",
        "Outstanding service to healthcare community",
      ],
    },
    {
      id: 2,
      icon: GraduationCap,
      title: "Fellow of GCIMS (FGCIMS)",
      subtitle: "Fellowship Recognition",
      description:
        "A prestigious fellowship awarded to medical practitioners who have shown exemplary dedication and leadership in integrative medical sciences, advancing the field through practice and mentorship.",
      eligibility: [
        "Minimum 10+ years in medical field",
        "Active contribution to alternative medicine",
        "Leadership in medical community",
        "Commitment to continuous medical education",
      ],
    },
    {
      id: 3,
      icon: Award,
      title: "Honorary Member (Hon. MGCIMS)",
      subtitle: "Membership Excellence Award",
      description:
        "Honoring dedicated medical professionals who have consistently supported and promoted integrative medical education, contributing to the growth and development of holistic healthcare practices.",
      eligibility: [
        "Minimum 5+ years of practice experience",
        "Active promotion of integrative medicine",
        "Participation in medical seminars/workshops",
        "Good standing in medical community",
      ],
    },
    {
      id: 4,
      icon: Star,
      title: "Excellence Award in Medical Practice",
      subtitle: "Outstanding Achievement Recognition",
      description:
        "Celebrating medical professionals who have achieved remarkable success in clinical practice, patient care, and community health initiatives, setting benchmarks for excellence in healthcare delivery.",
      eligibility: [
        "Proven track record of patient care excellence",
        "Innovation in medical treatment approaches",
        "Community health service involvement",
        "Peer recognition and recommendations",
      ],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto mt-16 sm:mt-20 md:mt-24 lg:mt-32 mb-12">
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16 md:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">
            Honorary Recognition
          </span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
          Celebrating excellence and distinguished contributions in medical
          sciences through prestigious awards and fellowships
        </p>
      </div>

      {/* Awards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
        {awards.map((award, index) => {
          const IconComponent = award.icon;
          return (
            <div
              key={award.id}
              className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.6s ease-out forwards",
                opacity: 0,
              }}
            >
              {/* Animated Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-500" />

              {/* Icon */}
              <div className="relative mb-5 sm:mb-6">
                <div className="inline-flex p-3 sm:p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/30 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-all duration-300">
                  <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-cyan-100 transition-colors duration-300">
                  {award.title}
                </h3>
                <p className="text-cyan-400 text-xs sm:text-sm font-medium mb-3 sm:mb-4 tracking-wide">
                  {award.subtitle}
                </p>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
                  {award.description}
                </p>

                {/* Eligibility Criteria */}
                <div className="space-y-2 sm:space-y-3">
                  <h4 className="text-sm sm:text-base font-semibold text-cyan-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                    Eligibility Criteria
                  </h4>
                  <ul className="space-y-2">
                    {award.eligibility.map((criterion, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300"
                      >
                        <span className="text-cyan-500 mt-1 text-xs">▹</span>
                        <span>{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div className="mt-12 sm:mt-16 md:mt-20 text-center">
        <div className="inline-block bg-gradient-to-r from-gray-900 to-black border border-cyan-500/30 rounded-2xl p-6 sm:p-8 md:p-10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Apply for Recognition
          </h3>
          <p className="text-gray-400 text-sm sm:text-base mb-5 sm:mb-6 max-w-2xl">
            If you believe you meet the criteria for any of our prestigious
            awards, we invite you to submit your application for consideration.
          </p>
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-semibold rounded-xl hover:from-cyan-400 hover:to-cyan-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50 text-sm sm:text-base">
            Submit Application
          </button>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default HonoraryDoctorate;
