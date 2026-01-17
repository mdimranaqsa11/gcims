"use client";

export default function TeachingApproach() {
  return (
    <section className="relative text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 text-gray-900 dark:text-white leading-snug">
            The GCIMS AI Learning Model
          </h2>

          <p className="mt-4 sm:mt-5 md:mt-6 text-gray-400 text-sm sm:text-base leading-relaxed">
            At GCIMS, we believe that modern medical education must go beyond
            traditional theory. Our AI-driven learning ecosystem is designed to
            transform how healthcare professionals learn, apply, and evolve in
            real-world clinical environments. By combining intelligent digital
            education with integrative medical sciences, we ensure measurable
            professional outcomes.
          </p>

          <h3 className="mt-6 sm:mt-7 md:mt-8 text-lg sm:text-xl font-semibold">
            1. AI-Integrated Blended Learning Model
          </h3>

          <p className="mt-2 sm:mt-3 text-gray-400 text-sm sm:text-base">
            Our programs follow a structured blended learning framework that
            combines advanced online education with applied clinical exposure.
          </p>

          <ul className="mt-4 sm:mt-5 md:mt-6 space-y-3 sm:space-y-4 text-gray-400 text-sm sm:text-base">
            <li>
              <strong className="text-white">
                AI-Powered Online Learning:
              </strong>{" "}
              Personalized learning paths, adaptive assessments, and data-driven
              progress tracking powered by artificial intelligence to enhance
              student understanding and retention.
            </li>

            <li>
              <strong className="text-white">
                Clinical & Practical Exposure:
              </strong>{" "}
              Case-based learning, virtual simulations, and real-world clinical
              scenarios that allow learners to apply medical knowledge with
              confidence and precision.
            </li>

            <li>
              <strong className="text-white">
                Integrative Medical Sciences:
              </strong>{" "}
              A unique curriculum that bridges conventional medical sciences
              with integrative and holistic healthcare approaches for
              comprehensive patient care.
            </li>
          </ul>

          <p className="mt-4 sm:mt-5 md:mt-6 text-gray-400 text-sm sm:text-base">
            This AI-enabled approach ensures that every concept learned is not
            only understood but practically applied—bridging the gap between
            academic learning and professional medical practice.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-64 sm:h-80 md:h-96 lg:h-[520px] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <img
            src="/images/talkAI.png"
            alt="GCIMS AI Based Medical Learning"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      </div>
    </section>
  );
}
