import React from 'react';
import Navbar from './Navbar';

export default function HeroSection() {
  return (
    <section className="relative mx-auto mb-14 max-w-[1360px] px-4 pt-2 sm:px-6">
      {/* Hero Banner with floating Navbar inside */}
      <div className="relative w-full">
        <Navbar />
        <img
          src="/images/banner.webp"
          alt="Palakkad Ashram Temple"
          className="block h-auto w-full"
        />
      </div>

      {/* Centered Golden Motif overlapping the bottom edge */}
      <div className="pointer-events-none absolute -bottom-8 left-1/2 z-20 -translate-x-1/2 sm:-bottom-10">
        <img
          src="/images/motif.webp"
          alt="Sacred Vel and Naga Motif"
          className="h-16 w-auto drop-shadow-md sm:h-20"
        />
      </div>
    </section>
  );
}
