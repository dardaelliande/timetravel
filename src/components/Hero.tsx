"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-start justify-center px-6 md:px-24 overflow-hidden border-b-[6px] border-concrete">
      {/* Background image */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 grayscale contrast-150 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-sH2oo7LTxb-Thn5vTOLZ8FQoZVSmVICTXR3ZH-gY9f_kc2HTZlC0ammCaFE3GxF9POff6fXpl3WFc6dSsc3CHxFoek9qMnLmu87107uPT-QEp7ZMyqvfLC_lImgHhl6Y-mELLg2MfHQaAn01ArZ4k39ATHGSTmvYrZKzwh9Fxl1dDFdzMTDejCqRnxoH9ICkzDeQeznPJdg927IF34hj1jE-kR5K7euqq6aCQG6cpas-l7i8xNmGYy0ZuCeXsowuwxVh3QQFRAc"
          alt="Futuristic clockwork mechanism"
          fill
          className="object-cover"
          priority
        />
      </div>

      <motion.div
        className="relative z-10 max-w-5xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-block bg-safety-orange text-stark-black px-4 py-1 mb-6 text-sm font-bold uppercase tracking-widest">
          FRAGMENT: THE ETERNAL EXPEDITION
        </div>

        <h1 className="text-7xl md:text-[10rem] leading-[0.85] font-black mb-8 tracking-tighter font-headline">
          TIME
          <br />
          <span className="text-safety-orange">TRAVEL</span>
          <br />
          AGENCY
        </h1>

        <p className="text-xl md:text-2xl max-w-2xl mb-12 border-l-4 border-safety-orange pl-6 py-2 bg-raw-gray/80">
          Luxury Temporal Journeys Beyond Imagination. Curated moments from the
          tapestry of history, preserved for the discerning traveler.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#destinations"
            className="bg-stark-white text-stark-black font-black px-12 py-5 uppercase text-lg hover:bg-safety-orange transition-colors brutalist-card-orange"
          >
            Explore Destinations
          </a>
          <button className="border-4 border-stark-white text-stark-white font-black px-12 py-5 uppercase text-lg hover:bg-raw-gray transition-colors">
            The Manifesto
          </button>
        </div>
      </motion.div>

      {/* Vertical scroll indicator */}
      <div className="absolute bottom-10 left-12 hidden md:block">
        <div className="text-vertical text-concrete text-xs font-bold tracking-[0.5em] uppercase border-r-2 border-concrete pr-2">
          SCROLL_FOR_DATA
        </div>
      </div>
    </section>
  );
}
