import React from 'react';
// ফিগমা থেকে আইকনটি এক্সপোর্ট করে এখানে ইমপোর্ট করুন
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
    <section className="bg-white py-24 px-6">
      <div className="max-w-[1100px] mx-auto">

        {/* Header - */}
        <div className="text-center mb-24">
          <span className="bg-[#B33B0E] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block mb-6">
            On-Demand Digital Team
          </span>
          <h2 className="text-[48px] font-extrabold text-[#1A1A1A] leading-tight">
            The Proprietary <span className="text-[#B33B0E]">Engine</span>
          </h2>
          <p className="text-[#666666] text-[18px] mt-4 max-w-2xl mx-auto">
            Our 4-Step Lifecycle designed to eliminate the gap between your product and your market.
          </p>
        </div>

        {/* Steps Zig-Zag Layout - */}
        <div className="space-y-16 relative">
          {steps.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center justify-between gap-10 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Text Content */}
              <div className="flex-1 max-w-[480px]">
                <span className="text-[#B33B0E] font-bold text-[24px] uppercase tracking-widest block mb-4">
                  {item.step}
                </span>
                <h3 className="text-[28px] font-bold text-[#1A1A1A] mb-5">
                  {item.title}
                </h3>
                <p className="text-[#666666] text-[16px] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Icon Side with Connecting Line - */}
              <div className="flex-1 flex items-center justify-center relative">
                {/* Connecting Line (Horizontal) */}
                <div className="absolute w-[80%] h-[1px] bg-[#EEEEEE] -z-10 hidden md:block"></div>

                {/* Circle Box Design */}
                <div className="w-[160px] h-[160px] bg-[#FFF8F5] rounded-full border border-[#FFE8E0] flex items-center justify-center">
                  <div className="w-[120px] h-[120px] bg-[#FFF1EB] rounded-full flex items-center justify-center shadow-inner">
                    <img
                      src={Frame226_4} // প্রতিটি ধাপের জন্য আলাদা আইকন ব্যবহার করতে চাইলে এখানে item.icon ব্যবহার করুন
                      alt="step icon"
                      className="w-10 h-10 object-contain opacity-70"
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
