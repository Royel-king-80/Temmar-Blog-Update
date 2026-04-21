import React from 'react';

// Images
import logo1 from '../assets/logo1.png';
import logo2 from '../assets/logo2.png';
import logo3 from '../assets/logo3.png';
import logo4 from '../assets/logo4.png';
import logo5 from '../assets/logo5.png';

import Frame226 from '../assets/Frame 226.png';
import Frame226_1 from '../assets/Frame 226 (1).png';
import Frame226_2 from '../assets/Frame 226 (2).png';
import Frame226_3 from '../assets/Frame 226 (3).png';
import Frame226_4 from '../assets/Frame 226 (4).png';
import Frame226_5 from '../assets/Frame 226 (5).png';

const LogoCloud = () => {
  const statsData = [
    { logo: logo1, icon: Frame226, count: "3,200+", label: "Teams onboarded" },
    { logo: logo2, icon: Frame226_1, count: "80+", label: "Integrations" },
    { logo: logo3, icon: Frame226_2, count: "+34%", label: "Conversion Lift" },
    { logo: logo4, icon: Frame226_3, count: "10 min", label: "Avg onboarding" },
    { logo: logo5, icon: Frame226_4, count: "$2.1B", label: "Revenue Influenced" },
    { logo: logo1, icon: Frame226_5, count: "99.98%", label: "Uptime SLA" },
    { logo: logo2, icon: Frame226_1, count: "-22%", label: "Churn reduction" },
    { logo: logo3, icon: Frame226_2, count: "4.8/5", label: "Avg Rating" }
  ];

  return (
    <section className="w-full bg-[#FCFCFC] py-20">
      <div className="max-w-[1440px] mx-auto px-10">

        {/* Grid Container */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-x-8 gap-y-14">

          {statsData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-start"
            >

              {/* Logo Section - Hover effect applied directly to image */}
              <div className="h-12 flex items-center mb-10">
                <img
                  src={item.logo}
                  alt="Logo"
                  className="h-8 w-auto object-contain opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer"
                />
              </div>

              {/* Icon + Text Section (Side by Side) */}
              <div className="flex items-start gap-3">
                <img
                  src={item.icon}
                  alt="icon"
                  className="w-5 h-5 mt-1 opacity-90"
                />

                <div className="flex flex-col">
                  <h3 className="text-[19px] font-bold text-[#1A1A1A] leading-none mb-1 tracking-tight">
                    {item.count}
                  </h3>
                  <p className="text-[11px] text-[#8C8C8C] font-medium leading-tight whitespace-nowrap">
                    {item.label}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default LogoCloud;
