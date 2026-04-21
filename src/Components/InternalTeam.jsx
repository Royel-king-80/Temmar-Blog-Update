import React from 'react';
// আপনার এসেট ফোল্ডারের পাথ ঠিক রাখুন
import shopifyIcon from '../assets/Frame 226 (4).png';
import contentIcon from '../assets/Frame 226 (1).png';
import socialIcon from '../assets/Frame 226 (5).png';

const InternalTeam = () => {
  const services = [
    {
      title: "Shopify Engineering",
      desc: "Infrastructure that survives scale. We build conversion-optimized commerce engines designed for speed, stability, and high-volume traffic.",
      icon: shopifyIcon,
      features: ["Bespoke Liquid Development", "Headless Commerce & Hydrogen", "System Integrations"]
    },
    {
      title: "Content Production",
      desc: "Content that establishes your brand as the definitive authority. Our assets are research-driven, human-centered, and performance-optimized.",
      icon: contentIcon,
      features: ["Strategic Story Systems", "Conversion-Led Creative", "Performance Feedback Loop"]
    },
    {
      title: "Social Media Ad",
      desc: "Acquisition driven by unit economics. We manage your ad spend as a capital investment focused on sustainable growth (CAC/LTV).",
      icon: socialIcon,
      features: ["Full-Funnel Acquisition", "Advanced Attribution (CAPI)", "Iterative Creative Testing"]
    }
  ];

  return (
    <section className="w-full py-20 bg-white">
      {/* বাইরের মেইন কন্টেইনার */}
      <div className="max-w-[1240px] mx-auto  p-8 md:p-16 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)]">

        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="bg-[#9F2D00] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block mb-6">
            On-Demand Digital Team
          </span>
          <h2 className="text-[32px] md:text-[40px] font-bold text-[#3A302C] leading-tight mb-6">
            A Seamless Extension of Your Internal Team
          </h2>
          <p className="text-[#666666] text-[16px] max-w-2xl mx-auto leading-relaxed">
            Outcome focused. We don't work like a vendor. We embed directly into your workflow — joining your Slack, attending your standups, and shipping work as if we were hired full-time.
          </p>
        </div>

        {/* Services Grid - Hover Effects Added Here */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col p-8 rounded-[32px] bg-[#FCF8F3] border-2 border-transparent hover:border-[#9F2D00]/20 hover:bg-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-default group"
            >
              {/* আইকন বক্স - হোভারে ছোট এনিমেশন */}
              <div className="w-12 h-12 bg-[#9F2D00] rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <img src={service.icon} alt="icon" className="w-5 h-5 invert brightness-200" />
              </div>

              {/* টাইটেল */}
              <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-4 group-hover:text-[#9F2D00] transition-colors">
                {service.title}
              </h3>

              {/* বর্ণনা */}
              <p className="text-[#666666] text-[14px] leading-relaxed mb-10 h-24">
                {service.desc}
              </p>

              {/* চেক লিস্ট */}
              <div className="space-y-4 mt-auto">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 border border-[#DDDDDD] rounded-md flex items-center justify-center bg-white shadow-sm group-hover:border-[#9F2D00]/40 transition-colors">
                      <svg className="w-3 h-3 text-[#666666]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[13px] text-[#444444] font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternalTeam;
