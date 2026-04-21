import React from 'react';
// আপনার এসেট ফোল্ডারের ইমেজগুলো এখানে ইমপোর্ট করা হয়েছে
import CardHover from '../assets/Card Hover.png'
import CardHover4 from '../assets/Card Hover 4.png'
import CardHover3 from '../assets/Card Hover 3.png'
import CardHover2 from '../assets/Card Hover 2.png'

const OurTeam = () => {
  const teamMembers = [
    {

      image: CardHover
    },
    {

      image: CardHover4
    },
    {

      image: CardHover3
    },
    {

      image: CardHover2
    }
  ];

  return (
    <section className="w-full py-16 ">
      {/* মেইন কন্টেইনার - ফিগমা অনুযায়ী বর্ডার ও প্যাডিং */}
      <div className="max-w-[1240px] mx-auto p-10 md:p-16">

        {/* Header Section */}
        <div className="mb-12">
          <span className="bg-[#9F2D00] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block mb-6">
            On-Demand Digital Team
          </span>
          <h2 className="text-[36px] md:text-[44px] font-bold text-[#1A1A1A] leading-tight mb-4">
            Your Vision, Our Team
          </h2>
          <p className="text-[#666666] text-[16px] max-w-xl leading-relaxed">
            We believe in working with you, not just for you. Get to know the specialists who are as invested in your digital growth as you are.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div key={index} className="group cursor-pointer">
              {/* ইমেজ কন্টেইনার - রাউন্ডেড কর্নার */}
              <div className="relative overflow-hidden rounded-[24px] mb-4 aspect-[4/5]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              </div>

              {/* টেক্সট কন্টেন্ট */}
              <div>
                <h4 className="text-[18px] font-bold text-[#1A1A1A] group-hover:text-[#9F2D00] transition-colors">
                  {member.name}
                </h4>
                <p className="text-[#9F2D00] text-[13px] font-medium mt-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
