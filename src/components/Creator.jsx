import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Creator() {
  const expertise = ['React', 'Node.js', 'Express', 'Mongodb', 'TypeScript'];

  return (
    <section className="px-4 md:px-margin-desktop py-section-gap max-w-container-max mx-auto" id="developers">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-4 border-2 border-primary/20 rounded-2xl -z-10 translate-x-4 translate-y-4" />
          <div className="w-full aspect-square rounded-2xl bg-surface-container overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="MD Nazmul Hasan portrait"
              src="https://i.ibb.co.com/VpwWfGrk/my-Image.png"
            />
          </div>
          <div className="absolute -bottom-6 -right-6  bg-gradient-to-br from-[#005e3f] to-[#aa1c29] px-8 py-6 rounded-2xl">
            <p className="font-display-xl text-[32px] text-white">1+</p>
            <p className="font-caption text-caption text-white">Years of Dev Experience</p>
          </div>
        </div>
        <div>
          <h2 className="font-headline-lg text-headline-lg mb-2">Meet the Creator</h2>
          <h3 className="font-headline-md text-[24px] text-primary mb-6">MD Nazmul Hasan</h3>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            As the Lead Developer of Amar-Khotha, Nazmul is dedicated to bridging the digital divide for Bangla speakers. His mission is to make technology more accessible through intuitive voice-based interfaces.
          </p>
          <div className="mb-8">
            <h4 className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant mb-4">Core Expertise</h4>
            <div className="flex flex-wrap gap-2">
              {expertise.map((skill, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-primary-container/10 text-primary-container rounded-full text-sm font-semibold">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-on-surface-variant hover:text-primary transition-colors text-2xl" href="https://github.com/NazmulHasanShefat" aria-label="GitHub">
              <FaGithub />
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors text-2xl" href="https://www.linkedin.com/in/nazmuldeveloper" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
