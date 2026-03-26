import React from "react";

const About = () => {
  return (
    <div
      className="min-h-screen py-16 px-6 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)",
      }}
    >
      {/* Decorative background circles */}
      <div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #38bdf8, transparent)" }}
      />
      <div
        className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #e11d48, transparent)" }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Header */}
        <span className="text-5xl block mb-4 animate-pulse">🫀</span>

        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          About Heart Care
        </h1>

        <p className="text-cyan-200 max-w-2xl mx-auto leading-relaxed">
          Heart Care is a smart healthcare platform built to help people
          understand their heart health using modern technology. By combining
          Artificial Intelligence and Machine Learning, we provide fast and
          accessible heart risk prediction and connect patients with
          professional doctors online.
        </p>

        {/* Glass Card */}
        <div className="mt-12 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition duration-300">
          <div className="grid md:grid-cols-3 gap-8 text-left">

            {/* AI Diagnosis */}
            <div className="group">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-cyan-300 transition">
                AI Heart Prediction
              </h3>
              <p className="text-cyan-200 text-sm leading-relaxed">
                Our system uses machine learning to analyze health data and
                provide a quick prediction about potential heart disease risks.
                This initial diagnosis is completely free for users.
              </p>
            </div>

            {/* Online Doctors */}
            <div className="group">
              <div className="text-3xl mb-3">👨‍⚕️</div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-cyan-300 transition">
                Online Doctor Care
              </h3>
              <p className="text-cyan-200 text-sm leading-relaxed">
                After receiving the prediction result, users can consult with
                experienced doctors through our online platform with a minimal
                consultation fee.
              </p>
            </div>

            {/* Accessibility */}
            <div className="group">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-cyan-300 transition">
                Fast & Accessible
              </h3>
              <p className="text-cyan-200 text-sm leading-relaxed">
                Our goal is to save people's time and make healthcare easier to
                access. With early awareness and professional advice, people can
                take better care of their heart health.
              </p>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="mt-10 max-w-3xl mx-auto text-cyan-200 text-sm leading-relaxed">
          Heart disease remains one of the leading health concerns worldwide.
          Our mission is to combine technology and healthcare to raise
          awareness, encourage early detection, and provide easier access to
          professional medical support.
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-gray-300 opacity-80">
          *AI predictions are for informational purposes only and do not replace
          professional medical diagnosis.
        </p>
      </div>
    </div>
  );
};

export default About;