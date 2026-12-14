import React from 'react';

export default function BabajiSection() {
  return (
    <section id="babaji" className="mx-auto max-w-4xl px-4 pb-16 pt-4 text-center sm:px-6">
      {/* Babaji Portrait with Lotus Backdrop */}
      <div className="mx-auto flex justify-center">
        <img
          src="/images/babaji.webp"
          alt="Sri Sharavana Baba"
          className="h-auto w-72 object-contain sm:w-96"
        />
      </div>

      {/* Small Golden Motif Divider */}
      <div className="mt-4 flex justify-center">
        <img
          src="/images/motif-1.webp"
          alt=""
          aria-hidden="true"
          className="h-6 w-auto object-contain"
        />
      </div>

      {/* Section Heading */}
      <h2 className="font-serif-heading mt-3 text-xl font-semibold tracking-[0.18em] text-[#6b2121] sm:text-2xl">
        SRI SHARAVANA BABA
      </h2>

      {/* Bio Paragraph */}
      <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
        Sri Sharavana Baba is a spiritual master and humanitarian whose life and teachings
        inspire countless devotees across the world. Through the Shree Sharavana Baba Foundation
        and its Ashrams, Babaji guides seekers on the path of devotion, selfless service, and
        inner awakening.
      </p>

      {/* Read More Button */}
      <div className="mt-6">
        <a
          href="#babaji-details"
          className="inline-block rounded-full bg-[#7a1c1c] px-8 py-2 text-xs font-medium tracking-wide text-white shadow-sm transition-colors hover:bg-[#5e1414]"
        >
          Read More
        </a>
      </div>
    </section>
  );
}
