import React from 'react';
import CardHover from '../assets/Card Hover.png'
import CardHover4 from '../assets/Card Hover 4.png'
import CardHover3 from '../assets/Card Hover 3.png'
import CardHover2 from '../assets/Card Hover 2.png'

const OurTeam = () => {
  const teamMembers = [
    { image: CardHover },
    { image: CardHover4 },
    { image: CardHover3 },
    { image: CardHover2 }
  ];

  return (
    /* -mt-20 বা -mt-32 ব্যবহার করে ওপরের সেকশনের গ্যাপ কমানো হয়েছে */
    <section className="w-full pt-0 pb-20 bg-white flex justify-center -mt-20 md:-mt-32 relative z-10">
      <div className="max-w-[1276px] w-full px-6">

        {/* ফিগমা অনুযায়ী বর্ডার ও প্যাডিং ফিক্সড */}
        <div className=" py-16 px-8 md:px-16 bg-white">

          {/* Header Section */}
          <div className="mb-12 text-left">
            <span className="bg-[#9F2D00] text-white text-[12px] font-bold px-4 py-1.5 rounded-[6px] uppercase tracking-widest inline-block mb-6">
              On-Demand Digital Team
            </span>
            <h2 className="text-[36px] md:text-[42px] font-black text-[#1C1917] leading-tight mb-4">
              Your Vision, Our Team
            </h2>
            <p className="text-[#6B7280] text-[16px] max-w-2xl leading-relaxed font-medium">
              We believe in working with you, not just for you. Get to know the specialists who are as invested in your digital growth as you are.
            </p>
          </div>

          {/* Team Grid - শুধু ইমেজ কার্ড */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group cursor-pointer">
                {/* ইমেজ কন্টেইনার */}
                <div className="relative overflow-hidden rounded-[24px] aspect-[4/5] bg-[#F9F7F5]">
                  <img
                    src={member.image}
                    alt="Team Member"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurTeam;
