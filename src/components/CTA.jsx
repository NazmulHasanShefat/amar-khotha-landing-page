import React from 'react';

export default function CTA() {
  return (
    <section className="px-4 md:px-margin-desktop py-24">
      <div className="max-w-container-max mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#005e3f] to-[#aa1c29] p-8 md:p-16 text-center text-white">
        {/* Abstract BG circles */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        
        <h2 className="font-headline-lg text-headline-lg mb-6 relative z-10">Start Typing Bangla Today</h2>
        <p className="font-body-lg text-body-lg mb-10 text-white/80 max-w-2xl mx-auto relative z-10">
          Join thousands of productive Bangla speakers. Download the app now and transform how you write.
        </p>
        <div className="relative z-10">
          <button className="bg-white text-red-600 px-10 py-5 rounded-xl font-headline-md text-[18px] shadow-xl hover:scale-105 transition-transform cursor-pointer">
            Download Now - It's Free
          </button>
          <p className="mt-4 font-caption text-caption text-white/60">Compatible with Windows 10 &amp; 11</p>
        </div>
      </div>
    </section>
  );
}
