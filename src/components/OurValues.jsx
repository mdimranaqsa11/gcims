import { ShieldCheck, Lightbulb, Eye, TrendingUp } from "lucide-react";

export default function OurValues() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Our Values
          </h2>
          <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base">
            Our values are the foundation of who we are and guide every action
            we take. They define not only what we do, but how we do it.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {/* CARD 1 */}
          <div className="group rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/10">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-cyan-500/10 text-cyan-400">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg font-semibold text-white">
              Integrity
            </h3>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
              Trust, honesty, ethics, and respect are at the core of our work
              culture. We uphold integrity in every interaction and decision.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="group rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/10">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-cyan-500/10 text-cyan-400">
              <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg font-semibold text-white">
              Innovation
            </h3>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
              We embrace innovation and AI-driven solutions to enhance learning
              experiences for students, educators, and healthcare professionals.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="group rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/10">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-cyan-500/10 text-cyan-400">
              <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg font-semibold text-white">
              Transparency
            </h3>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
              We promote open communication, accountability, and clarity in our
              academic processes, partnerships, and professional practices.
            </p>
          </div>

          {/* CARD 4 */}
          <div className="group rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/10">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-cyan-500/10 text-cyan-400">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg font-semibold text-white">
              Performance
            </h3>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
              We continuously evaluate performance, embrace feedback, and strive
              for excellence in education, technology, and outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
