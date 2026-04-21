import React from "react";

// ⚠️ file name exact match রাখো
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
    <section className="">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="bg-[#9F2D00] text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest">
            On-Demand Digital Team
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mt-6">
            What makes TeamMeer different?
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            We've stripped away the unnecessary to focus on what matters: your growth.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-[#FCF8F3] rounded-2xl p-6 cursor-pointer
                         transition-all duration-300
                         hover:-translate-y-2 hover:shadow-xl hover:bg-white"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-[#9F2D00] rounded-lg flex items-center justify-center mb-5
                              transition-all duration-300
                              group-hover:scale-110 group-hover:rotate-6">
                <img src={item.icon} alt="icon" className="w-6 h-6" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-3
                             transition-colors duration-300
                             group-hover:text-[#9F2D00]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed
                            transition-colors duration-300
                            group-hover:text-gray-700">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ThreeCards;
