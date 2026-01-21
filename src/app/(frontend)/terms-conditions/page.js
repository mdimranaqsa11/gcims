"use client";

import React from "react";
import { FileText, Mail, Phone } from "lucide-react";

const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 mt-16">
      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="bg-[#0b0f14] border border-cyan-500/20 rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 md:p-10 lg:p-12">
          {/* Introduction */}
          <div className="mb-10">
            <div className="bg-black/60 border-l-4 border-cyan-400 p-5 rounded-r-2xl">
              <p className="text-sm sm:text-base leading-relaxed text-gray-300">
                Welcome to the Global Council of Integrative Medical Sciences
                (GCIMS). These Terms and Conditions govern your use of our
                website, services, and educational programs. By accessing or
                using our services, you agree to be bound by these terms. Please
                read them carefully.
              </p>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-10 text-sm sm:text-base leading-relaxed">
            {[
              [
                "1. Acceptance of Terms",
                "By accessing and using the GCIMS website and services, you accept and agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree, you must not use our services.",
                "These terms apply to all visitors, learners, and users. GCIMS reserves the right to modify these terms at any time, and continued use signifies acceptance.",
              ],
              [
                "2. Eligibility",
                "You must be at least 18 years old or have reached the age of majority in your jurisdiction to use our services.",
                "If under 18, use of services requires parental or legal guardian consent.",
              ],
              [
                "3. User Accounts",
                "Certain services require account creation. You are responsible for maintaining confidentiality of login credentials.",
                "GCIMS may suspend or terminate accounts for false information or policy violations.",
              ],
              [
                "4. Course Enrollment & Fees",
                "Enrollment is subject to availability and completion of payment.",
                "All fees are non-refundable unless specified otherwise.",
              ],
              [
                "5. Intellectual Property Rights",
                "All GCIMS content is protected under international intellectual property laws.",
                "Content may only be used for personal, non-commercial educational purposes.",
              ],
              [
                "6. User Conduct",
                "Users must comply with applicable laws and ethical academic conduct.",
                "Unauthorized access, misconduct, or content misuse is strictly prohibited.",
              ],
              [
                "7. Academic Integrity",
                "Plagiarism, cheating, or academic dishonesty will result in disciplinary action.",
                "All submissions must be original unless stated otherwise.",
              ],
              [
                "8. Certification & Credentials",
                "Certificates indicate successful program completion only.",
                "GCIMS credentials do not grant legal authority to practice medicine.",
              ],
              [
                "9. Disclaimers & Liability",
                "Services are provided on an 'as-is' basis without warranties.",
                "GCIMS shall not be liable for indirect or consequential damages.",
              ],
              [
                "10. Termination",
                "GCIMS may terminate access without notice for violations.",
                "Obligations prior to termination remain enforceable.",
              ],
              [
                "11. Governing Law",
                "These terms are governed by the laws of India.",
                "Courts of New Delhi shall have exclusive jurisdiction.",
              ],
            ].map(([title, p1, p2], idx) => (
              <section key={idx}>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-3">
                  {title}
                </h2>
                <p className="mb-3">{p1}</p>
                {p2 && <p>{p2}</p>}
              </section>
            ))}

            {/* Contact Section */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-4">
                Contact Information
              </h2>
              <div className="bg-black/70 border border-cyan-500/20 rounded-2xl p-5 space-y-3">
                <p className="font-semibold text-white">
                  Global Council of Integrative Medical Sciences (GCIMS)
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  legal@gcims.org
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  +27 655 887 055
                </p>
                <p className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-cyan-400 mt-1" />
                  Cowey Park Centre, Office 304, Mkhizia Road, Durban, South
                  Africa
                </p>
              </div>
            </section>

            {/* Acknowledgment */}
            <section className="border-t border-cyan-500/30 pt-8">
              <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-2xl p-5">
                <h3 className="font-bold text-lg sm:text-xl text-cyan-300 mb-2">
                  Acknowledgment
                </h3>
                <p className="text-sm sm:text-base">
                  By using GCIMS services, you acknowledge that you have read,
                  understood, and agreed to these Terms and Conditions.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditionsPage;
