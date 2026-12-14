import React from 'react';
import HeroSection from './components/HeroSection';
import BabajiSection from './components/BabajiSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Section 1: Floating Navbar & Temple Hero */}
        <HeroSection />
        {/* Section 2: Sri Sharavana Baba */}
        <BabajiSection />
      </main>
    </div>
  );
}
