import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Audience from './components/Audience';
import Creator from './components/Creator';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background text-on-surface font-body-md antialiased overflow-x-hidden min-h-screen">
      <Navbar />
      <main className="mt-24">
        <Hero />
        <Features />
        <HowItWorks />
        <Audience />
        <Creator />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
