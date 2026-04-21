import React from "react";

// icons (নিজের path অনুযায়ী ঠিক করো)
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
    <section className="bg-[] py-24">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Top Tag */}
        <div className="mb-6">
          <span className="bg-[#9F2D00] from-orange-600 to-orange-500 text-white text-[16px] px-4 py-1 rounded-md font-medium shadow">
            On-Demand Digital Team
          </span>
        </div>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight mb-4">
          The Unified <span className="text-[#CA3500]">Growth Theory</span>
        </h2>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl mb-12 leading-relaxed">
          The End of Disconnected Growth. The traditional agency model is broken. We offer a Unified Performance Layer where infrastructure, narrative, and acquisition work as one intelligent system.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-[#EFEAE6] p-6 rounded-2xl hover:shadow-lg transition duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center bg-orange-600 rounded-lg mb-4 group-hover:scale-110 transition">
                <img src={item.icon} alt="" className="w-5 h-5" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                {item.title}
              </h3>

              {/* Text */}
              <p className="text-sm text-gray-600 leading-relaxed">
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
