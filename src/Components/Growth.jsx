import React from "react";

// icons (আপনার প্রজেক্টের পাথ অনুযায়ী ঠিক আছে)
import Frame226_4 from '../assets/Frame 226 (4).png'
import Frame226_1 from '../assets/Frame 226 (1).png'
import Frame226_5 from '../assets/Frame 226 (5).png'

const Growth = () => {
  const data = [
    {
      icon: Frame226_4,
      title: "Infrastructure is the Foundation",
      desc: "A slow Shopify site or broken tracking pixel will cap your growth, no matter how much you spend on ads. We build the technical foundation that removes all growth ceilings."
    },
    {
      icon: Frame226_1,
      title: "Narrative is the Growth Multiplier",
      desc: "In an AI-saturated world, generic content is invisible. We create high-signal, research-backed content that builds authority and drives qualified traffic."
    },
    {
      icon: Frame226_5,
      title: "Acquisition is the Feedback Loop",
      desc: "Ads are not just a sales tool; they are a data tool. We use ad performance to dictate site changes and content topics in real-time, creating a unified growth engine."
    }
  ];

  return (
    /* ফিগমা অনুযায়ী সেকশন হাইট ৪৯০ পিক্সেল এবং উইডথ ১২৭৬ পিক্সেল */
    <section className="w-full flex justify-center py-24 bg-white">
      <div className="max-w-[1276px] w-full px-6">

        {/* ১. টপ ট্যাগ */}
        <div className="mb-6 flex justify-start">
          <span className="bg-[#9F2D00] text-white text-[12px] px-4 py-1.5 rounded-[6px] font-bold uppercase tracking-wider">
            On-Demand Digital Team
          </span>
        </div>

        {/* ২. হেডলাইন ও সাব-টেক্সট (৮৪০ পিক্সেল কন্টেইনারে সীমাবদ্ধ) */}
        <div className="max-w-[840px] mb-12">
          <h2 className="text-[40px] md:text-[48px] font-black text-[#1A1A1A] leading-[1.1] mb-6">
            The Unified <span className="text-[#CA3500]">Growth Theory</span>
          </h2>

          <p className="text-[#6B7280] text-[16px] leading-[1.6] font-medium">
            The End of Disconnected Growth. The traditional agency model is broken. We offer a Unified Performance Layer where infrastructure, narrative, and acquisition work as one intelligent system.
          </p>
        </div>

        {/* ৩. কার্ড গ্রিড - হোভার ইফেক্টসহ সাজানো */}
        <div className="grid md:grid-cols-3 gap-[48px]">
          {data.map((item, index) => (
            <div
              key={index}
              /* Hover Effects: Background change, Shadow, and Lifting up */
              className="bg-[#EFEAE6] p-8 rounded-[24px] flex flex-col items-start min-h-[280px]
                         transition-all duration-300 ease-in-out cursor-pointer group
                         hover:bg-[#F9F7F5] hover:shadow-2xl hover:-translate-y-3"
            >
              {/* আইকন বক্স - হোভারে স্কেল হবে */}
              <div className="w-12 h-12 flex items-center justify-center bg-[#C2410C] rounded-[12px] mb-6
                              transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <img src={item.icon} alt="" className="w-5 h-5 brightness-0 invert" />
              </div>

              {/* কার্ড টাইটেল - হোভারে কালার সামান্য গাঢ় হবে */}
              <h3 className="text-[20px] font-bold text-[#1A1A1A] mb-4 leading-snug group-hover:text-[#CA3500] transition-colors">
                {item.title}
              </h3>

              {/* কার্ড ডেসক্রিপশন */}
              <p className="text-[14px] text-[#6B7280] leading-[1.6] font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Growth;
