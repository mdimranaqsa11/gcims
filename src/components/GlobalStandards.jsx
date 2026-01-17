"use client";

export default function GlobalStandards() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
        {/* LEFT – ACCREDITATION CARDS */}
        <div className="relative rounded-xl hidden md:block sm:rounded-2xl border border-white/10 bg-linear-to-b from-white/5 to-transparent p-4 sm:p-5 md:p-6">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:gap-6">
            {/* CARD 1 */}
            <div className="flex items-center justify-center bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
              <img
                src="/images/TIAMA-Accreditation-CPD.png"
                alt="TIAMA Accreditation"
                className="object-contain w-32 sm:w-40 md:w-44 lg:w-[180px] h-auto"
              />
            </div>

            {/* CARD 2 */}
            <div className="flex items-center justify-center bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
              <img
                src="/images/TIAMA-Branding-logo.png"
                alt="CPD Accreditation"
                className="object-contain w-32 sm:w-40 md:w-44 lg:w-[180px] h-auto"
              />
            </div>
          </div>
        </div>

        {/* RIGHT – CONTENT */}
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-white">
            Accreditation, CPD & Global Standards
          </h2>

          <p className="mt-4 sm:mt-5 md:mt-6 text-sm sm:text-base text-gray-400 leading-relaxed">
            GCIMS is committed to delivering globally aligned, ethically driven,
            and quality-focused medical education. Our programs are developed in
            accordance with international academic frameworks, professional
            healthcare standards, and evolving global medical practices, and are
            registered under Accreditation & CPD Reference{" "}
            <span className="font-semibold text-gray-300">
              TIA-25UNI-ACPD-00487B
            </span>{" "}
            issued by TIAMA (Turkey international academy of The Medical Science
            & Aesthetics).
          </p>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
            We collaborate with internationally recognized accreditation bodies
            and professional organizations to ensure that our certifications,
            diplomas, and training programs meet global acceptance and
            professional credibility.
          </p>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
            Through AI-powered learning systems, continuous curriculum updates,
            and outcome-based education models, GCIMS ensures that learners gain
            future-ready skills aligned with real-world medical and integrative
            healthcare requirements.
          </p>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
            Our commitment extends beyond education—focusing on ethical
            practice, lifelong learning, and global professional mobility for
            healthcare practitioners worldwide.
          </p>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
            Accredited Global Training Provider | Est. in 2018 | Reference ID:
            GCIMS-SA-2018
          </p>
        </div>

        <div className="relative rounded-xl md:hidden block sm:rounded-2xl border border-white/10 bg-linear-to-b from-white/5 to-transparent p-4 sm:p-5 md:p-6">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:gap-6">
            {/* CARD 1 */}
            <div className="flex items-center justify-center bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
              <img
                src="/images/TIAMA-Accreditation-CPD.png"
                alt="TIAMA Accreditation"
                className="object-contain w-32 sm:w-40 md:w-44 lg:w-[180px] h-auto"
              />
            </div>

            {/* CARD 2 */}
            <div className="flex items-center justify-center bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
              <img
                src="/images/TIAMA-Branding-logo.png"
                alt="CPD Accreditation"
                className="object-contain w-32 sm:w-40 md:w-44 lg:w-[180px] h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
