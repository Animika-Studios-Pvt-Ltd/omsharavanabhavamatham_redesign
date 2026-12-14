import React from 'react';
import HeroSection from './components/HeroSection';
import BabajiSection from './components/BabajiSection';
import ServicesSection from './components/ServicesSection';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <main>
        {/* Section 1: Floating Navbar & Temple Hero */}
        <HeroSection />
        {/* Section 2: Sri Sharavana Baba */}
        <BabajiSection />
        {/* Section 3: Book a Pooja, Donate, Devotee Experiences */}
        <ServicesSection />
      </main>
    </div>
  );
}
