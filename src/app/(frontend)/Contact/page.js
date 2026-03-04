import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="relative min-h-screen px-4 sm:px-6 lg:px-8 sm:py-34 py-23">
      {/* PAGE HEADER */}
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gradient animate-gradient">
          Contact Us
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
          Connect with GCIMS for academic inquiries, program information,
          accreditation details, and institutional collaborations.
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="mt-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT – CONTACT INFO */}
        <div className="space-y-8">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <h2 className="text-xl font-semibold text-white">
              GCIMS Contact Information
            </h2>

            <div className="mt-6 space-y-5 text-sm text-gray-400">
              <div className="flex gap-3">
                <MapPin className="text-cyan-400 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">
                    GCIMS – Durban Office
                  </p>
                  <p>
                    Cowey Park Centre, Office 304 <br />
                    107 Problem Mkhizia Road <br />
                    Durban, South Africa
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="text-cyan-400 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <a
                    href="tel:+27655887055"
                    className="hover:text-cyan-400 transition"
                  >
                    +27 65 588 7055
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="text-cyan-400 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">
                    GCIMS – Mescow, Russia Office
                  </p>
                  <p>Rublyovskoye Hwy 36k2, entrance 2, Mescow, Russia</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="text-cyan-400 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <a
                    href="tel:+27655887055"
                    className="hover:text-cyan-400 transition"
                  >
                    +79 998 5117 86
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="text-cyan-400 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">Email</p>
                  <a
                    href="mailto:info@gcims.org"
                    className="hover:text-cyan-400 transition"
                  >
                    info@gcims.org
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="text-cyan-400 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">Office Hours</p>
                  <p>
                    Monday – Friday <br />
                    10:00 AM – 6:00 PM (GMT)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            GCIMS operates through both virtual and regional offices. On-site
            visits are available by prior appointment only.
          </p>
        </div>

        {/* RIGHT – MAP */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <h2 className="text-xl font-semibold text-white">
            Send Us a Message
          </h2>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full rounded-lg bg-black border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg bg-black border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Subject
              </label>
              <input
                type="text"
                placeholder="Inquiry subject"
                className="w-full rounded-lg bg-black border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                className="w-full rounded-lg bg-black border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 rounded-lg bg-cyan-500 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
            >
              Submit Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
