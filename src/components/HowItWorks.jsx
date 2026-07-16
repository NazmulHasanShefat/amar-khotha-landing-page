import React from 'react';
import { MdDesktopWindows, MdAdsClick, MdRecordVoiceOver, MdEditDocument } from 'react-icons/md';

export default function HowItWorks() {
  const steps = [
    {
      stepNum: 1,
      title: 'Open Amar-Khotha',
      description: 'Launch the app on your Windows desktop.',
      icon: <MdDesktopWindows className="text-3xl text-primary" />,
    },
    {
      stepNum: 2,
      title: 'Click Microphone',
      description: 'Select the input field and hit the record button.',
      icon: <MdAdsClick className="text-3xl text-primary" />,
    },
    {
      stepNum: 3,
      title: 'Speak Bangla',
      description: 'Talk naturally into your device\'s microphone.',
      icon: <MdRecordVoiceOver className="text-3xl text-primary" />,
    },
    {
      stepNum: 4,
      title: 'Text Appears',
      description: 'Your words are typed instantly into any app.',
      icon: <MdEditDocument className="text-3xl text-primary" />,
    },
  ];

  return (
    <section className="px-4 md:px-margin-desktop py-section-gap max-w-container-max mx-auto overflow-hidden" id="how-it-works">
      <div className="text-center mb-16">
        <h2 className="font-headline-lg text-headline-lg mb-stack-md">Four Steps to Efficiency</h2>
      </div>
      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">
        {/* Connecting Line (Desktop) */}
        <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-outline-variant -z-10" />
        
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center text-center max-w-[240px] w-full relative">
            <div className="w-20 h-20 bg-white shadow-lg border border-primary/20 rounded-full flex items-center justify-center mb-6 relative">
              {step.icon}
              <span className="absolute -right-2 -top-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                {step.stepNum}
              </span>
            </div>
            <h4 className="font-headline-md text-[18px] mb-2">{step.title}</h4>
            <p className="font-body-md text-on-surface-variant">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
