import React from 'react';

const CTASection = () => {
  return (
    /* wrapper div টি ব্যবহার করা হয়েছে যাতে সেকশনটি মাঝখানে থাকে */
    <div className="w-full px-4 md:px-10 py-12">
      <section className="relative max-w-7xl mx-auto bg-[#FCF8F3] py-20 px-6 rounded-[32px] overflow-hidden border border-gray-100 shadow-sm">

        {/* Grid Background Pattern */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: 'linear-gradient(#000 0.5px, transparent 0.5px), linear-gradient(90deg, #000 0.5px, transparent 0.5px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">

          {/* Top Badge */}
          <span className="bg-[#C2410C] text-white text-[10px] md:text-[12px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 shadow-sm">
            On-Demand Digital Team
          </span>

          {/* Main Heading */}
          <h2 className="text-3xl md:text-5xl  text-[#3A302C] mb-4 tracking-tight leading-tight">
            Ready to scale your digital presence?
          </h2>

          {/* Subtext */}
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mb-10 leading-relaxed">
            If you value technical excellence and measurable ROI over vanity metrics, let's discuss your roadmap.
          </p>

          {/* Buttons Group */}
          <div className="flex flex-col sm:flex-row items-center gap-4">

            {/* Primary Button */}
            <button className="group bg-[#C2410C] hover:bg-[#A8380A] text-white font-bold py-4 px-8 rounded-xl flex items-center gap-2 transition-all duration-300 shadow-lg shadow-orange-200 hover:-translate-y-1 active:scale-95">
              Start Free Trial
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>

            {/* Secondary Button */}
            <button className="flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-400 text-gray-800 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:bg-gray-50 active:scale-95">
              Watch Demo
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
                <circle cx="12" cy="12" r="10" />
                <polygon points="10 8 16 12 10 16 10 8" />
              </svg>
            </button>

          </div>
        </div>
      </section>
    </div>
  );
};

export default CTASection;
