import React, { useState } from "react";
import {
  FiDownload,
  FiX,
  FiCheckCircle,
  FiExternalLink,
  FiAlertTriangle,
} from "react-icons/fi";
import { FaGoogleDrive } from "react-icons/fa";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const driveLink =
    "https://drive.google.com/file/d/1zDMTnLzfEZbS15cWSQwsWyfuw5juniNi/view?usp=sharing";
  const match = driveLink.match(/\/d\/([^/]+)/);
  const FILE_ID = match ? match[1] : null;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${FILE_ID}`;

  return (
    <section className="relative px-4 md:px-margin-desktop pt-10 max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
      {/* Left Content */}
      <div className="z-10">
        <h1 className="font-display-xl text-4xl text-gray-900 mb-stack-md leading-tight">
          Bangla Voice Typing <br />
          <span className="text-primary">Made Effortless</span>
        </h1>
        <p className="font-body-lg text-body-lg text-gray-600 mb-stack-lg max-w-xl">
          Experience the next generation of Bangla productivity. Speak naturally
          and watch your words transform into text instantly with 99% accuracy
          across all your Windows applications.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="primary-cta px-8 py-4 rounded-xl text-white font-label-md text-[16px] flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer shadow-lg shadow-primary/25"
          >
            <FiDownload className="text-lg" />
            Download for Windows
          </button>
        </div>

        {/* User Social Proof */}
        <div className="mt-8 flex items-center gap-3">
          <div className="flex -space-x-3">
            <div
              className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBBlag9fHPIGlftJiVARFO-NqVZbAoUb3-aIQEM9oDlQH-cHDYJVViCjfBZCChKoQ2vOK1LH1a3nWQ3KNFPT6IkWQNWuayav2OCdlS8mXIGi_Qf76665fet-v6Dk9WjNb86OxGndVobU7IUhX9ORuD68dQAM0T4YHqgbEF2l5-zMbY5nZpJWDhgSaEwElYeTgARzluhsXX1clO9x-S4joc2-kEFBpO4q8iLNwOTu7JB2_JHxfCugWi0xA')`,
              }}
              title="Satisfied user"
            />
            <div
              className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBH5OdeTfqsrldXIkCQQYNt0dOcOEX0gJoK80VwJYiCYyoN4xz3-7KQfwuZYn-bj1wA9yFoMBt4C8bg8l1V_STtrppPkNneVCb8J7AQDgh_3d2GJ2dqcECNI4SAJ7miOIzLctvBl7RDSjlXohYsRVXJvcWIlTO6OQXKZH5QKhSmUYB54fLa-Ev3yHMHmj5YQMHr1DDtD8vf0-5pLvpwBvi2a7ymUT-x-Y0QwZ4KRJ5aoktu4AIH65krHw')`,
              }}
              title="Creative writer"
            />
            <div
              className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDH9m0IAg3QqPgPvivCc_9s5NkkAVVsRz9nq_9-iaDE1Y5X8Q6WB3g4Y7tMFDigTXvTXMrQ74zbPJBNRA-NovSS1pMjukXAdnwxIvrtxrNjH7_N08Yfy0XCjcNZR0_sh_IKhP_7M2Co72_Rt2qFFal1WRVNF7z-Jx-SxoLnzeCxujRdJzmEegWWnh-959wzGit0oCYyv_sTn1B9wI11hMnFAClMWB1Bv9jNFA4TdZx3tQKRmdYpSBqJLw')`,
              }}
              title="Tech developer"
            />
          </div>
          <span className="font-caption text-caption text-gray-600">
            <strong className="text-gray-900">5,000+</strong>{" "}
            users already productive
          </span>
        </div>
      </div>

      {/* Right Preview Card */}
      <div className="relative mt-8 lg:mt-0">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden shadow-2xl bg-white/70 border border-gray-200/50">
          <img
            className="rounded-xl w-full"
            alt="Laptop displaying the Amar-Khotha interface"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuARduBqnZo4w4AnPuOxTGRBvEp4fDlemnHZAcJecFd9rmdIWWrc0-l-L2JOoCXW-YptX51qUjMlFBPOExgf90MLlYdVpDZBJe1Atno4amVjSQXEZPX9Jt__GU7j_hr1cL3cwD6OyXPQToZQA7_njSZWuCJ0a3qXWcgOZ9-HoYuuut6y8jbQzD75P8pTpLF4IUghJWF1p7t0rG7jWP2BPiP0Q70TdlieTn5vvU4XoBkmp8AkDTM918uohQ"
          />
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-end gap-1.5 bg-white/85 backdrop-blur-md px-8 py-4 rounded-full border border-white/40 shadow-md">
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.1s", height: "12px" }}
            />
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.3s", height: "24px" }}
            />
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.2s", height: "18px" }}
            />
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.5s", height: "32px" }}
            />
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.4s", height: "20px" }}
            />
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.6s", height: "14px" }}
            />
            <div
              className="waveform-bar w-1 bg-primary rounded-full"
              style={{ animationDelay: "0.1s", height: "28px" }}
            />
          </div>
        </div>
      </div>

      {/* Download & Installation Guide Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-gray-200 shadow-2xl p-6 md:p-8 text-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <FiDownload className="text-primary" />
                  Download Amar Kotha for Windows
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Windows 10 / 11 (64-bit) • Safe & Lightweight Installer
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            {/* Direct Download Section */}
            <div className="my-6 p-5 rounded-xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h3 className="font-semibold text-gray-900 text-base">
                  Ready to start voice typing?
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mt-0.5">
                  Click the button to download directly from Google Drive.
                </p>
              </div>
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm md:text-base flex items-center justify-center gap-2.5 shadow-md transition-all hover:scale-[1.02] shrink-0"
              >
                <FaGoogleDrive className="text-lg" />
                Download from Google Drive
                <FiExternalLink className="text-sm opacity-80" />
              </a>
            </div>

            {/* Windows SmartScreen Guide */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm md:text-base">
                <FiAlertTriangle className="text-lg shrink-0" />
                <span>
                  Installation Note: If Windows SmartScreen appears
                </span>
              </div>

              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Because this is a newly released independent app without a paid
                Microsoft certificate, Windows Defender SmartScreen may show a
                blue warning popup when you open the file for the first time.
                Follow these 2 simple steps to run it safely:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Step 1 */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                        1
                      </span>
                      <span className="font-semibold text-sm text-gray-900">
                        Click &ldquo;More info&rdquo;
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">
                      On the <strong>&ldquo;Windows protected your PC&rdquo;</strong>{" "}
                      screen, click the underlined{" "}
                      <span className="underline font-medium text-blue-600">
                        More info
                      </span>{" "}
                      link on the left.
                    </p>
                  </div>
                  {/* Visual Mockup of Screenshot 1 */}
                  <div className="rounded-lg bg-[#0066CC] text-white p-3 text-xs shadow-inner">
                    <p className="font-semibold text-sm mb-1">
                      Windows protected your PC
                    </p>
                    <p className="text-[10px] text-blue-100 leading-snug">
                      Microsoft Defender SmartScreen prevented an unrecognised
                      app from starting.
                    </p>
                    <span className="inline-block mt-1.5 underline font-semibold text-white bg-white/20 px-1.5 py-0.5 rounded">
                      More info ← Click here
                    </span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                        2
                      </span>
                      <span className="font-semibold text-sm text-gray-900">
                        Click &ldquo;Run anyway&rdquo;
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">
                      A new button will appear at the bottom right. Click{" "}
                      <strong className="text-gray-900">
                        Run anyway
                      </strong>{" "}
                      to launch the app.
                    </p>
                  </div>
                  {/* Visual Mockup of Screenshot 2 */}
                  <div className="rounded-lg bg-[#0066CC] text-white p-3 text-xs shadow-inner flex flex-col justify-between">
                    <p className="font-semibold text-sm mb-2">
                      Windows protected your PC
                    </p>
                    <div className="flex justify-end gap-2 mt-3">
                      <span className="bg-white text-gray-900 font-bold px-2.5 py-1 rounded text-[11px] ring-2 ring-yellow-300">
                        Run anyway
                      </span>
                      <span className="bg-white/90 text-gray-700 px-2.5 py-1 rounded text-[11px]">
                        Don&apos;t run
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                <FiCheckCircle /> 100% Virus-Free & Verified
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}