import React from "react";

export default function Research() {
  return (
    <div className="rw-x-hidden px-4 sm:px-6 lg:px-8 sm:py-34 py-23 ">
      {/* PAGE HEADING */}
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gradient animate-gradient">
          Research
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
          Advancing integrative medical sciences through ethical research,
          innovation, and AI-enabled academic inquiry.
        </p>
      </div>

      {/* INTRO */}
      <section className="mt-16 max-w-7xl mx-auto">
        <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
          The{" "}
          <strong className="text-white">
            Global Council of Integrative Medical Sciences (GCIMS)
          </strong>{" "}
          is committed to fostering responsible, evidence-based research that
          supports the advancement of medical education, integrative healthcare,
          and emerging digital learning methodologies. Our research initiatives
          are designed to align academic inquiry with real-world healthcare
          challenges while maintaining ethical, scientific, and professional
          standards.
        </p>
      </section>

      {/* RESEARCH FOCUS AREAS */}
      <section className="mt-16 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          Research Focus Areas
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Integrative Medical Sciences",
              desc: "Research exploring the integration of conventional medical sciences with evidence-based complementary and holistic healthcare approaches.",
            },
            {
              title: "AI in Medical Education",
              desc: "Studies focused on artificial intelligence, adaptive learning systems, and data-driven educational models for healthcare training.",
            },
            {
              title: "Digital & Virtual Learning",
              desc: "Evaluation of virtual classrooms, simulation-based learning, and remote clinical education frameworks.",
            },
            {
              title: "Clinical Skill Development",
              desc: "Research centered on competency-based education, practical skill acquisition, and outcome-oriented medical training.",
            },
            {
              title: "Public & Community Health",
              desc: "Research initiatives addressing preventive healthcare, community-based health education, and social health services.",
            },
            {
              title: "Healthcare Ethics & Policy",
              desc: "Exploration of ethical standards, regulatory frameworks, and responsible practice in modern healthcare education.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-cyan-400/50 transition"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH APPROACH */}
      <section className="mt-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Our Research Approach
          </h2>
          <p className="mt-6 text-gray-400 leading-relaxed">
            GCIMS adopts a structured and interdisciplinary research approach
            that emphasizes academic rigor, ethical responsibility, and global
            relevance. Our methodology integrates traditional research
            frameworks with AI-assisted analysis tools to support evidence-based
            insights and continuous knowledge development.
          </p>

          <ul className="mt-6 space-y-4 text-gray-400 text-sm">
            <li>
              • Ethical research practices aligned with international academic
              guidelines
            </li>
            <li>• AI-assisted data analysis and learning outcome evaluation</li>
            <li>
              • Collaboration with academic institutions and healthcare
              professionals
            </li>
            <li>
              • Focus on translational research for practical healthcare impact
            </li>
          </ul>
        </div>

        {/* RIGHT INFO CARD */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8">
          <h3 className="text-xl font-semibold text-white">
            Academic & Research Integrity
          </h3>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            All GCIMS research activities are conducted in alignment with global
            academic standards, institutional ethics policies, and responsible
            research practices. Research outputs are intended for educational,
            academic, and professional development purposes.
          </p>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="mt-20 max-w-7xl mx-auto">
        <p className="text-xs text-gray-500 leading-relaxed">
          Research initiatives at GCIMS are academic and educational in nature
          and do not constitute clinical diagnosis, medical advice, or
          regulatory approval unless explicitly stated. All research activities
          are subject to ethical review and applicable institutional policies.
        </p>
      </section>
    </div>
  );
}
