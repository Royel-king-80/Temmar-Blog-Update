import React from "react";
import shopifyIcon from "../assets/Frame 226 (4).png";
import contentIcon from "../assets/Frame 226 (1).png";
import socialIcon from "../assets/Frame 226 (5).png";

const features = [
  {
    title: "No Technical Debt",
    desc: "We build it right the first time so you don't have to rewrite your store in 12 months. Speed, stability, and scalability are built-in.",
    icon: shopifyIcon,
  },
  {
    title: "Global Reach",
    desc: "Based in Dhaka, operating globally. We understand the nuances of the US, European, and GCC markets deeply.",
    icon: contentIcon,
  },
  {
    title: "Ownership Mentality",
    desc: "We don't hide behind 'hours worked.' We report on outcomes, revenue, and growth, treating your business as our own.",
    icon: socialIcon,
  },
];

const ThreeCards = () => {
  return (
    /* ফিগমা অনুযায়ী ওপরের গ্যাপ ঠিক করতে -mt-20 এবং py-12 ব্যবহার করা হয়েছে */
    <section className="w-full  flex justify-center pb-20 -mt-16 relative z-10">
      <div className="max-w-[1276px] w-full px-6">

        {/* মেইন কন্টেইনার - ফিগমা অনুযায়ী উইডথ ১২৭৬ এবং হাইট ফ্লেক্সিবল (Hug) করা হয়েছে */}
        <div className="  px-8 md:px-16  ">

          {/* Header Section */}
          <div className="text-center mb-12">
            <span className="bg-[#9F2D00] text-white text-[12px] font-bold px-4 py-1.5 rounded-[6px] uppercase tracking-widest inline-block mb-6">
              On-Demand Digital Team
            </span>

            <h2 className="text-[32px] md:text-[40px] font-black text-[#1C1917] leading-tight mb-4">
              What makes TeamMeer different?
            </h2>

            <p className="text-[#6B7280] text-[16px] max-w-2xl mx-auto leading-relaxed font-medium">
              We've stripped away the unnecessary to focus on what matters: your growth.
            </p>
          </div>

          {/* Cards Grid - ফিগমা অনুযায়ী ৪৮ পিক্সেল গ্যাপ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-[#F9F7F5] rounded-[24px] p-8 transition-all duration-300 hover:bg-white hover:shadow-lg border border-transparent hover:border-[#F3F0E9]"
              >
                {/* Icon */}
                <div className="w-12 h-12 mb-6">
                  <img src={item.icon} alt="icon" className="w-full h-full object-contain" />
                </div>

                {/* Title */}
                <h3 className="text-[18px] font-bold text-[#1C1917] mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#6B7280] text-[14px] leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ThreeCards;
