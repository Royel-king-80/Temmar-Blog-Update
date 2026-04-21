import React from 'react';

const FaqSection = () => {
    return (
       <section class="bg-[#1C1917] text-white py-16 px-6 md:px-20 rounded-[32px] mx-4 my-10 overflow-hidden">
  <div class="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">

    <div class="md:w-1/2 space-y-6">
      <span class="bg-[#C2410C] text-[10px] uppercase font-black px-4 py-1.5 rounded-full tracking-widest">
        On-Demand Digital Team
      </span>
      <h2 class="text-2xl pt-10 text[#FCF8F3]  font-bold leading-tight">
        Frequently Asked  Questions
      </h2>
      <p class="text-[#DBD4CD] text-lg max-w-sm leading-relaxed">
        Have questions about our process? <br />We're here to explain how we bridge the gap between engineering and growth.
      </p>

      <button class="group relative bg-[#9F2D00] hover:bg-[#A8380A] text-white font-bold py-4 px-8 rounded-xl flex items-center gap-3 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(194,65,12,0.3)] active:scale-95">
        Message Us
        <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
      </button>
    </div>

    <div class="md:w-1/2 flex flex-col gap-4 w-full">

      <div class="group bg-[#FCF8F3] hover:bg-white text-black p-6 rounded-[24px] flex justify-between items-center cursor-pointer transition-all duration-300 border border-transparent hover:border-orange-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transform hover:scale-[1.02]">
        <span class="font-semibold text-gray-800">What is the realistic timeline for ROI?</span>
        <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center group-hover:bg-[#C2410C] group-hover:text-white transition-colors duration-300">
          <span class="text-xl">+</span>
        </div>
      </div>

      <div class="group bg-[#FCF8F3] hover:bg-white text-black p-6 rounded-[24px] flex justify-between items-center cursor-pointer transition-all duration-300 border border-transparent hover:border-orange-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transform hover:scale-[1.02]">
        <span class="font-semibold text-gray-800">Is a large ad budget required to start?</span>
        <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center group-hover:bg-[#C2410C] group-hover:text-white transition-colors duration-300">
          <span class="text-xl">+</span>
        </div>
      </div>

      <div class="group bg-[#FCF8F3] hover:bg-white text-black p-6 rounded-[24px] flex justify-between items-center cursor-pointer transition-all duration-300 border border-transparent hover:border-orange-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transform hover:scale-[1.02]">
        <span class="font-semibold text-gray-800">How do you handle underperforming campaigns?</span>
        <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center group-hover:bg-[#C2410C] group-hover:text-white transition-colors duration-300">
          <span class="text-xl">+</span>
        </div>
      </div>

    </div>
  </div>
</section>
    );
};

export default FaqSection;
