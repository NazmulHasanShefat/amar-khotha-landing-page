import React from 'react';
import { MdSchool, MdHistoryEdu, MdBadge, MdPersonSearch } from 'react-icons/md';

export default function Audience() {
  const groups = [
    {
      title: 'Students',
      description: 'Drafting assignments and research papers in Bangla at lightning speed.',
      icon: <MdSchool className="text-4xl text-primary mx-auto mb-4" />,
    },
    {
      title: 'Writers',
      description: 'Perfect for poets, bloggers, and novelists who prefer voice to capture flow.',
      icon: <MdHistoryEdu className="text-4xl text-secondary mx-auto mb-4" />,
    },
    {
      title: 'Professionals',
      description: 'Managing emails and official Bangla documentation without keyboard fatigue.',
      icon: <MdBadge className="text-4xl text-tertiary mx-auto mb-4" />,
    },
    {
      title: 'Researchers',
      description: 'Transcribing interviews and observations instantly in their native language.',
      icon: <MdPersonSearch className="text-4xl text-on-primary-fixed-variant mx-auto mb-4" />,
    },
  ];

  return (
    <section className="px-4 md:px-margin-desktop py-section-gap bg-surface-container-low">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg">Who uses Amar-Khotha?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {groups.map((group, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant hover:border-primary transition-colors text-center"
            >
              {group.icon}
              <h4 className="font-headline-md text-[20px] mb-2">{group.title}</h4>
              <p className="font-body-md text-on-surface-variant">{group.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
