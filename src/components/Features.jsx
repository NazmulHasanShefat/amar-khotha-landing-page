import React from 'react';
import { MdMic, MdFlashOn, MdSecurity, MdUpdate } from 'react-icons/md';

export default function Features() {
  const featureList = [
    {
      title: 'Voice to Text',
      description: 'Real-time transcription with industry-leading speed and accuracy for effortless Bangla writing.',
      icon: <MdMic className="text-2xl" />,
      colorClass: 'bg-primary/10 text-primary',
    },
    {
      title: 'Ultra-Fast',
      description: 'Optimized engine ensures zero lag between your speech and text appearing on the screen.',
      icon: <MdFlashOn className="text-2xl" />,
      colorClass: 'bg-secondary/10 text-secondary',
    },
    {
      title: 'Privacy First',
      description: 'Your voice data is processed securely. We prioritize your privacy and data sovereignty.',
      icon: <MdSecurity className="text-2xl" />,
      colorClass: 'bg-tertiary/10 text-tertiary',
    },
    {
      title: 'Auto-Punctuation',
      description: 'Intelligently adds Dari (।), Comma (,), and Question marks (?) based on your tone and pauses.',
      icon: <MdUpdate className="text-2xl" />,
      colorClass: 'bg-error/10 text-error',
    },
  ];

  return (
    <section className="px-4 md:px-margin-desktop py-section-gap bg-surface-container-lowest" id="features">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-section-gap">
          <h2 className="font-headline-lg text-headline-lg mb-stack-md">Advanced Features for Power Users</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Built with cutting-edge AI to understand the nuances of Bangla dialects and regional accents.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {featureList.map((feature, idx) => (
            <div key={idx} className="glass-card p-stack-lg rounded-2xl">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-stack-md ${feature.colorClass}`}>
                {feature.icon}
              </div>
              <h3 className="font-headline-md text-[20px] mb-2">{feature.title}</h3>
              <p className="font-body-md text-on-surface-variant">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
