import React from 'react';
import { MdKeyboardVoice } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-margin-desktop py-stack-lg gap-gutter max-w-container-max mx-auto">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="font-headline-md text-headline-md font-bold text-on-surface flex items-center gap-2">
            <MdKeyboardVoice className="text-2xl text-primary" />
            <span>Amar-Khotha</span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xs text-center md:text-left">
            &copy; 2026 Amar-Khotha. All rights reserved. Built for effortless Bangla productivity.
          </p>
        </div>
        <div className="flex gap-stack-lg flex-wrap justify-center">
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">
            Terms of Service
          </a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">
            Contact Support
          </a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">
            Documentation
          </a>
        </div>
      </div>
    </footer>
  );
}
