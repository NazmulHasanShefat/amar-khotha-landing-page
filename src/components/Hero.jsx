import React from "react";
import { FiDownload } from "react-icons/fi";

export default function Hero() {
  const driveLink =
    "https://drive.google.com/file/d/1Tot1wOTeURDFNj6jTyKjfAFWDsq_qFYT/view?usp=sharing";
  const match = driveLink.match(/\/d\/([^/]+)/);
  const FILE_ID = match ? match[1] : null;
const downloadUrl = `https://drive.google.com/uc?export=download&id=${FILE_ID}`;

  return (
    <section className="relative px-4 md:px-margin-desktop pt-10 max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
      <div className="z-10">
        <h1 className="font-display-xl text-4xl text-on-surface mb-stack-md leading-tight">
          Bangla Voice Typing <br />
          <span className="text-primary">Made Effortless</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-xl">
          Experience the next generation of Bangla productivity. Speak naturally
          and watch your words transform into text instantly with 99% accuracy
          across all your Windows applications.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={`https://amar-khotha-web-server.vercel.app/api/download?fileId=${FILE_ID}`}
            target="_self" // একই ট্যাবে ডাউনলোড শুরু হবে, নতুন পেজে নিয়ে যাবে না
            rel="noopener noreferrer"
            className="primary-cta px-8 py-4 rounded-xl text-white font-label-md text-[16px] flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
          >
            <FiDownload className="text-lg" />
            Download for Windows
          </a>
          <a
            href={downloadUrl}
            className="px-8 py-4 rounded-xl border border-primary text-primary font-label-md text-[16px] flex items-center gap-2 hover:bg-primary/5 transition-colors cursor-pointer justify-center"
          >
            <img src="https://i.ibb.co.com/CCpYt0j/Google-Drive-icon-2020-svg.webp" width={20} height={20} alt="" />
           drive 
          </a>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <div className="flex -space-x-3">
            <div
              className="w-10 h-10 rounded-full border-2 border-white bg-surface-container bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBBlag9fHPIGlftJiVARFO-NqVZbAoUb3-aIQEM9oDlQH-cHDYJVViCjfBZCChKoQ2vOK1LH1a3nWQ3KNFPT6IkWQNWuayav2OCdlS8mXIGi_Qf76665fet-v6Dk9WjNb86OxGndVobU7IUhX9ORuD68dQAM0T4YHqgbEF2l5-zMbY5nZpJWDhgSaEwElYeTgARzluhsXX1clO9x-S4joc2-kEFBpO4q8iLNwOTu7JB2_JHxfCugWi0xA')`,
              }}
              title="Satisfied user"
            />
            <div
              className="w-10 h-10 rounded-full border-2 border-white bg-surface-container bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBH5OdeTfqsrldXIkCQQYNt0dOcOEX0gJoK80VwJYiCYyoN4xz3-7KQfwuZYn-bj1wA9yFoMBt4C8bg8l1V_STtrppPkNneVCb8J7AQDgh_3d2GJ2dqcECNI4SAJ7miOIzLctvBl7RDSjlXohYsRVXJvcWIlTO6OQXKZH5QKhSmUYB54fLa-Ev3yHMHmj5YQMHr1DDtD8vf0-5pLvpwBvi2a7ymUT-x-Y0QwZ4KRJ5aoktu4AIH65krHw')`,
              }}
              title="Creative writer"
            />
            <div
              className="w-10 h-10 rounded-full border-2 border-white bg-surface-container bg-cover bg-center"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDH9m0IAg3QqPgPvivCc_9s5NkkAVVsRz9nq_9-iaDE1Y5X8Q6WB3g4Y7tMFDigTXvTXMrQ74zbPJBNRA-NovSS1pMjukXAdnwxIvrtxrNjH7_N08Yfy0XCjcNZR0_sh_IKhP_7M2Co72_Rt2qFFal1WRVNF7z-Jx-SxoLnzeCxujRdJzmEegWWnh-959wzGit0oCYyv_sTn1B9wI11hMnFAClMWB1Bv9jNFA4TdZx3tQKRmdYpSBqJLw')`,
              }}
              title="Tech developer"
            />
          </div>
          <span className="font-caption text-caption text-on-surface-variant">
            <strong className="text-on-surface">5,000+</strong> users already
            productive
          </span>
        </div>
      </div>
      <div className="relative mt-8 lg:mt-0">
        {/* Background Decorative Blob */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden shadow-2xl">
          <img
            className="rounded-xl w-full"
            alt="Laptop displaying the Amar-Khotha interface"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuARduBqnZo4w4AnPuOxTGRBvEp4fDlemnHZAcJecFd9rmdIWWrc0-l-L2JOoCXW-YptX51qUjMlFBPOExgf90MLlYdVpDZBJe1Atno4amVjSQXEZPX9Jt__GU7j_hr1cL3cwD6OyXPQToZQA7_njSZWuCJ0a3qXWcgOZ9-HoYuuut6y8jbQzD75P8pTpLF4IUghJWF1p7t0rG7jWP2BPiP0Q70TdlieTn5vvU4XoBkmp8AkDTM918uohQ"
          />
          {/* Voice Waveform Overlay Simulation */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-end gap-1.5 bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-white/40">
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
    </section>
  );
}
