import React from 'react';
import { useNavigate } from 'react-router-dom';

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)",
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20 animate-pulse"
          style={{ background: "radial-gradient(circle, #0891b2, transparent)" }}
        />
        <div
          className="absolute bottom-20 right-20 w-48 h-48 rounded-full opacity-15 animate-bounce"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)", animationDuration: "3s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full opacity-25 animate-ping"
          style={{ background: "radial-gradient(circle, #10b981, transparent)", animationDuration: "2s" }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Heart icon with animation */}
        <div className="mb-6">
          <span className="text-6xl md:text-8xl animate-pulse inline-block">🫀</span>
        </div>

        {/* Main title with highlight animation */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight" style={{ fontFamily: "'Georgia', serif" }}>
          <span className="inline-block animate-fadeInUp">Your Heart,</span>{" "}
          <span className="inline-block animate-fadeInUp animation-delay-200 text-cyan-300">Our Priority</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl mb-8 opacity-90 animate-fadeInUp animation-delay-400 max-w-2xl mx-auto">
          Advanced cardiac care with cutting-edge technology. Get personalized diagnosis and expert consultations for a healthier heart.
        </p>

        {/* Call to action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp animation-delay-600">
          <button
            onClick={() => navigate('/diagnosis')}
            className="btn btn-lg text-white font-semibold px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 border-none"
            style={{
              background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0e7490 100%)",
            }}
          >
            🩺 Start Diagnosis
          </button>
          <button
            onClick={() => navigate('/doctors')}
            className="btn btn-lg btn-outline text-white border-white hover:bg-white hover:text-gray-800 font-semibold px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            👨‍⚕️ Meet Our Specialists
          </button>
        </div>

        {/* Additional highlight text */}
        <div className="mt-8 text-sm md:text-base opacity-75 animate-fadeInUp animation-delay-800">
          <p>Trusted by thousands • 24/7 Emergency Support • State-of-the-Art Facilities</p>
        </div>
      </div>

      {/* Custom CSS for animations (inline for simplicity) */}
      <style>{`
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
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
          opacity: 0;
        }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
      `}</style>
    </div>
  );
};

export default Banner;