import React, { useState } from 'react';
import { MdExpandMore } from 'react-icons/md';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: 'Is Amar-Khotha really free to use?',
      answer: 'Yes! We offer a fully-featured free version for personal use. We believe in democratizing access to voice technology for all Bangla speakers.',
    },
    {
      question: 'Does it work with Microsoft Word?',
      answer: 'Absolutely. Amar-Khotha acts as a system-wide input method, meaning it works seamlessly with MS Word, Notepad, Chrome, and any other Windows app.',
    },
    {
      question: 'How accurate is the transcription?',
      answer: 'Our engine is trained on diverse Bangla dialects, achieving over 98-99% accuracy in quiet environments. It even handles code-switching (Bangla + English) quite well.',
    },
    {
      question: 'Do I need a high-end PC?',
      answer: "No. We've optimized Amar-Khotha to be lightweight. It runs smoothly on most Windows 10 and 11 computers without significant battery drain.",
    },
  ];

  const handleToggle = (idx) => {
    setActiveIndex(activeIndex === idx ? -1 : idx);
  };

  return (
    <section className="px-4 md:px-margin-desktop py-section-gap bg-surface-container-low" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-outline-variant p-6 transition-all"
              >
                <button
                  className="flex justify-between items-center w-full text-left cursor-pointer font-headline-md text-[20px] focus:outline-none"
                  onClick={() => handleToggle(idx)}
                >
                  <span>{faq.question}</span>
                  <MdExpandMore
                    className={`text-2xl transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-40 mt-4 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="font-body-md text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
