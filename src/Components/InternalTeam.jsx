import React from 'react';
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
    /* ফিগমা অনুযায়ী সেকশন গ্যাপ এবং উইডথ ১২৭৬ পিক্সেল */
    <section className="w-full bg-white pt-10 pb-24 flex justify-center">
      <div className="max-w-[1276px] w-full px-6">

        {/* ইনার কার্ড স্টাইল কন্টেইনার (ফিগমায় এটি একটি লাইট ব্যাকগ্রাউন্ড ফ্রেমের ভেতর থাকে) */}
        <div className=" rounded-[48px] py-20 px-8 md:px-16 ">

          {/* হেডার সেকশন */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <span className="bg-[#9F2D00] text-white text-[12px] font-bold px-4 py-1.5 rounded-[6px] uppercase tracking-widest">
                On-Demand Digital Team
              </span>
            </div>

            <h2 className="text-[36px] md:text-[42px] font-black text-[#1C1917] leading-tight mb-6">
              A Seamless Extension of Your Internal Team
            </h2>

            <p className="text-[#6B7280] text-[16px] md:text-[18px] max-w-3xl mx-auto leading-relaxed font-medium">
              Outcome focused. We don't work like a vendor. We embed directly into your workflow — joining your Slack, attending your standups, and shipping work as if we were hired full-time.
            </p>

            {/* ফিগমা অনুযায়ী ডেকোরেটিভ ডিভাইডার */}
            <div className="flex justify-center mt-8">
              <div className="w-12 h-[2px] bg-[#9F2D00] opacity-20"></div>
            </div>
          </div>

          {/* কার্ড গ্রিড - ফিগমা অনুযায়ী ৪৮ পিক্সেল গ্যাপ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col p-10 rounded-[32px] bg-white border border-[#EFECE6]
                           transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group"
              >
                {/* আইকন বক্স */}
                <div className="w-14 h-14 bg-[#CA3500] rounded-2xl flex items-center justify-center mb-8">
                  <img src={service.icon} alt="icon" className="w-6 h-6 invert brightness-200" />
                </div>

                {/* টাইটেল */}
                <h3 className="text-[24px] font-bold text-[#1C1917] mb-4">
                  {service.title}
                </h3>

                {/* বর্ণনা */}
                <p className="text-[#6B7280] text-[15px] leading-relaxed mb-10 h-20">
                  {service.desc}
                </p>

                {/* ফিচার লিস্ট (চেক আইকন সহ) */}
                <div className="space-y-4 pt-4 border-t border-[#F3F0E9]">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 border border-[#E5E7EB] rounded-md flex items-center justify-center bg-white">
                        <svg className="w-3 h-3 text-[#CA3500]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-[14px] text-[#4B5563] font-semibold">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default InternalTeam;
