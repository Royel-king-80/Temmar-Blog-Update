import React from 'react';
import Frame226_4 from '../assets/Frame 226 (4).png';

const Proprietary = () => {
  const steps = [
    {
      step: "Step 01",
      title: "Technical & Narrative Audit",
      desc: "We don't start with a 'package'. We identify where the 'leaks' are in your current funnel, auditing both technical data and content authority.",
    },
    {
      step: "Step 02",
      title: "Foundational Stabilization",
      desc: "We fix the infrastructure. This means optimizing Shopify performance, setting up clean data tracking, and defining core narrative pillars.",
    },
    {
      step: "Step 03",
      title: "The Acquisition Launch",
      desc: "Once the foundation is solid, we deploy high-velocity ad campaigns and SEO content clusters to create the initial data loop.",
    },
    {
      step: "Step 04",
      title: "Continuous Optimization",
      desc: "Weekly sprints. We review heatmaps, ad data, and holdings to transparently report on what moved, what failed, and what's changing next.",
    }
  ];

  return (
    /* ফিগমা অনুযায়ী মেইন সেকশন প্যাডিং এবং উইডথ ১০৫৮ পিক্সেল */
    <section className="w-full bg-white py-10 px-6 flex justify-center border-t border-gray-50">
      <div className="max-w-[1058px] w-full">

        {/* হেডার সেকশন - ফিগমা অনুযায়ী বাম পাশে অ্যালাইন করা হয়েছে */}
        <div className="mb-24 text-left">
          <span className="bg-[#9F2D00] text-white text-[12px] font-bold px-4 py-1.5 rounded-[6px] uppercase tracking-widest inline-block mb-6">
            On-Demand Digital Team
          </span>
          <h2 className="text-[48px] font-black text-[#1C1917] leading-tight mb-6">
            The Proprietary <span className="text-[#CA3500]">Engine</span>
          </h2>
          <p className="text-[#6B7280] text-[18px] max-w-[640px] font-medium leading-relaxed">
            Our 4-Step Lifecycle designed to eliminate the gap between your product and your market.
          </p>
          {/* ফিগমা অনুযায়ী হালকা ডিভাইডার লাইন */}
          <div className="w-20 h-[2px] bg-[#CA3500] mt-8 opacity-30"></div>
        </div>

        {/* স্টেপস গ্রিড - জিক-জ্যাক লেআউট */}
        <div className="flex flex-col gap-[64px] relative">
          {steps.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-16 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* টেক্সট কন্টেন্ট পার্ট */}
              <div className="flex-1 text-left">
                <span className="text-[#CA3500] font-black text-[24px] uppercase tracking-tighter block mb-2">
                  {item.step}
                </span>
                <h3 className="text-[28px] font-bold text-[#1C1917] mb-5 leading-tight">
                  {item.title}
                </h3>
                <p className="text-[#6B7280] text-[16px] leading-[1.7] font-medium">
                  {item.desc}
                </p>
              </div>

              {/* আইকন ও কানেক্টিং লাইন পার্ট */}
              <div className="flex-1 flex items-center justify-center relative">

                {/* হরাইজন্টাল কানেক্টিং লাইন (শুধুমাত্র ডেস্কটপে) */}
                <div className="absolute w-[80%] h-[1px] bg-gray-200 -z-10 hidden md:block">
                    <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full ${
                        index % 2 === 0 ? "right-0" : "left-0"
                    }`}></div>
                </div>

                {/* সার্কেল ডিজাইন - ফিগমা অনুযায়ী সফট কালার */}
                <div className="w-[180px] h-[180px] bg-[#FFF8F5] rounded-full flex items-center justify-center border border-[#FFE8E0]">
                  <div className="w-[130px] h-[130px] bg-[#FFF1EB] rounded-full flex items-center justify-center shadow-inner transition-transform duration-500 hover:scale-105">
                    <img
                      src={Frame226_4}
                      alt="step icon"
                      className="w-12 h-12 object-contain opacity-60"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Proprietary;
