import React from 'react';

const CTASection = () => {
  return (
    /* ফিগমা অনুযায়ী ওপরের গ্যাপ ঠিক করতে -mt-16 এবং উইডথ ১২৭৬ পিক্সেল */
    <div className="w-full flex justify-center  mt-16 relative z-10">

      {/* মেইন কন্টেইনার - ফিগমা সাইজ W: 1276, H: 416 */}
      <section className="relative w-full max-w-[1276px] h-auto md:h-[416px] bg-[#FCF8F3] flex flex-col items-center justify-center px-6  overflow-hidden border border-[#F3F0E9] mx-6">

        {/* ফিগমা স্টাইল গ্রিড ব্যাকগ্রাউন্ড (Grid Lines) */}
        <div
          className="absolute inset-0 opacity-[0.2]"
          style={{
            backgroundImage: `linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">

          {/* Top Badge */}
          <span className="bg-[#9F2D00] text-white text-[12px] font-bold px-4 py-1.5 rounded-[6px] uppercase tracking-widest mb-6">
            On-Demand Digital Team
          </span>

          {/* Main Heading - ফিগমা ফন্ট সাইজ ও স্টাইল */}
          <h2 className="text-[32px] md:text-[44px] font-black text-[#1C1917] mb-4 leading-tight">
            Ready to scale your digital presence?
          </h2>

          {/* Subtext */}
          <p className="text-[#6B7280] text-[16px] md:text-[18px] max-w-2xl mb-10 font-medium leading-relaxed">
            If you value technical excellence and measurable ROI over vanity metrics, let's discuss your roadmap.
          </p>

          {/* Buttons Group */}
          <div className="flex flex-col sm:flex-row items-center gap-4">

            {/* Primary Button */}
            <button className="group bg-[#9F2D00] hover:bg-[#CA3500] text-white font-bold py-4 px-10 rounded-[12px] flex items-center gap-3 transition-all duration-300 shadow-lg shadow-[#9F2D00]/10">
              Start Free Trial
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>

            {/* Secondary Button */}
            <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] hover:border-[#1C1917] text-[#1C1917] font-bold py-4 px-10 rounded-[12px] transition-all duration-300">
              Watch Demo
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
