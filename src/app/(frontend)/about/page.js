import TeachingApproach from "@/components/TeachingApproach";
import GlobalStandards from "@/components/GlobalStandards";
import React from "react";
import OurValues from "@/components/OurValues";
import HonoraryDoctorate from "@/components/HonoraryDoctorate";
import Faculty from "@/components/Faculty";

export default function About() {
  return (
    <div className="relative min-h-screen overflow-x-hidden pb-0 sm:py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter h-auto sm:h-20 md:h-24 lg:h-32 flex items-center justify-center md:mt-16 mt-20 text-gradient animate-gradient">
        About Us
      </h1>
      <p className="mt-4 sm:mt-5 md:mt-6 max-w-7xl mx-auto text-left text-gray-600 dark:text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
        The{" "}
        <strong className="text-gray-100">
          Global Council of Integrative Medical Sciences (GCIMS)
        </strong>{" "}
        is an interInternational recognized educational organization dedicated
        to advancing and promoting virtual learning in medical education
        worldwide. Established in 2018, GCIMS was founded with a vision to
        provide accessible, career-focused training that blends traditional
        healing wisdom with modern healthcare practices. Through innovative
        programs and expert-led instruction, GCIMS empowers students to gain
        comprehensive skills that support successful careers in the medical and
        integrative health fields.
      </p>
      <p className="mt-3 sm:mt-4 md:mt-5 max-w-7xl mx-auto text-left text-gray-600 dark:text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
        Our mission is to prepare dedicated healthcare professionals who serve
        their communities through strong foundations in medical science,
        skill-based training, early virtual education, and comprehensive social
        health services.
      </p>
      <p className="mt-3 sm:mt-4 md:mt-5 max-w-7xl mx-auto text-left text-gray-600 dark:text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
        With over two decades of excellence, we have certified more than 12,000
        students and continue to expand our reach to aspiring healthcare
        professionals worldwide.
      </p>
      <TeachingApproach />
      <GlobalStandards />
      <Faculty />
      <HonoraryDoctorate />
      <OurValues />
    </div>
  );
}
