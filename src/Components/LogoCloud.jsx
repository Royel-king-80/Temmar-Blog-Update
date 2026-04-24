import React from 'react';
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
  // statsData ডিফাইন করা হলো এরর ফিক্স করার জন্য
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
    <section className="w-full bg-[#FCFCFC] py-[40px] flex justify-center border-b border-gray-50">
      <div className="max-w-[1276px] w-full px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-12 items-start">
          {statsData.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="h-10 w-full flex items-center justify-center mb-10">
                <img
                  src={item.logo}
                  alt="Logo"
                  className="h-6 w-auto object-contain opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
                />
              </div>

              <div className="flex items-start gap-2 justify-center w-full">
                <img src={item.icon} alt="icon" className="w-4 h-4 mt-1" />
                <div className="flex flex-col text-left">
                  <h3 className="text-[18px] font-bold text-[#1C1917] leading-none mb-1.5">{item.count}</h3>
                  <p className="text-[10px] text-[#8E8E8E] font-bold uppercase tracking-wider">{item.label}</p>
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
