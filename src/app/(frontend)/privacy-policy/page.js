import React from "react";
import { FileText, Mail } from "lucide-react";

const PrivacyPolicyPage = () => {
  return (
    <div className="text-gray-300 mt-16">
      {/* Content Section */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 xl:px-20">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-10 border-l-4 border-cyan-400">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Introduction
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-gray-400">
                  Global Council of Integrative Medical Sciences (GCIMS) is
                  committed to protecting your privacy. This Privacy Policy
                  explains how we collect, use, disclose, and safeguard your
                  information when you access our website or services.
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-12">
            {/* Section Template */}
            {[
              {
                id: 1,
                title: "Information We Collect",
                content: (
                  <>
                    <p>
                      We may collect personal, derivative, and financial data to
                      provide secure and effective services.
                    </p>
                  </>
                ),
              },
              {
                id: 2,
                title: "Use of Your Information",
                content: (
                  <ul className="space-y-2 pl-5 list-disc marker:text-cyan-400">
                    <li>Manage user accounts and services</li>
                    <li>Process transactions and communication</li>
                    <li>Improve website performance and learning experience</li>
                  </ul>
                ),
              },
              {
                id: 3,
                title: "Disclosure of Your Information",
                content: (
                  <p>
                    Information may be disclosed to comply with legal
                    obligations, protect rights, or support operational
                    services.
                  </p>
                ),
              },
              {
                id: 4,
                title: "Security of Your Information",
                content: (
                  <p>
                    We use administrative, technical, and physical safeguards to
                    protect your personal information. However, no system can be
                    guaranteed 100% secure.
                  </p>
                ),
              },
              {
                id: 5,
                title: "Policy for Children",
                content: (
                  <p>
                    GCIMS does not knowingly collect information from children
                    under the age of 13.
                  </p>
                ),
              },
              {
                id: 6,
                title: "Changes to This Privacy Policy",
                content: (
                  <p>
                    This policy may be updated periodically. Changes will be
                    posted on this page with an updated revision date.
                  </p>
                ),
              },
              {
                id: 7,
                title: "Your Rights",
                content: (
                  <ul className="space-y-2 pl-5 list-disc marker:text-cyan-400">
                    <li>Right to access your data</li>
                    <li>Right to rectification and erasure</li>
                    <li>Right to restrict or object to processing</li>
                    <li>Right to data portability</li>
                  </ul>
                ),
              },
            ].map((section) => (
              <div key={section.id}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-cyan-500/10 border border-cyan-400/30 rounded-lg flex items-center justify-center text-cyan-400 font-bold">
                    {section.id}
                  </div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>
                <div className="ml-12 text-sm sm:text-base leading-relaxed text-gray-400">
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-6 border-l-4 border-cyan-400">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Contact Us
                </h2>
                <p className="text-gray-400 mb-4">
                  For any privacy-related concerns, please contact:
                </p>
                <div className="text-sm sm:text-base text-gray-400 space-y-1">
                  <p className="font-semibold text-white">
                    Global Council of Integrative Medical Sciences (GCIMS)
                  </p>
                  <p>Email: privacy@gcims.org</p>
                  <p>Phone: +27 655 887 055</p>
                  <p>
                    Address: Cowey Park Centre, Office 304, 107 Problem Mkhizia
                    Road, Durban, South Africa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
