"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface DestinationCardProps {
  year: string;
  code: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  reversed?: boolean;
}

export default function DestinationCard({
  year,
  code,
  title,
  description,
  imageUrl,
  imageAlt,
  reversed = false,
}: DestinationCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-center">
      {/* Image */}
      <motion.div
        className={`relative z-10 ${
          reversed
            ? "md:col-start-6 md:col-end-13 md:order-2"
            : "md:col-start-1 md:col-end-8"
        }`}
        initial={{ opacity: 0, x: reversed ? 60 : -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="border-[6px] border-stark-white overflow-hidden aspect-video grayscale brightness-75 hover:grayscale-0 transition-all duration-500">
          <Image
            src={imageUrl}
            alt={imageAlt}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        className={`mt-[-40px] md:mt-0 relative z-20 ${
          reversed
            ? "md:col-start-1 md:col-end-7 md:order-1"
            : "md:col-start-7 md:col-end-13"
        }`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="bg-stark-white text-stark-black p-10 brutalist-card-orange">
          <div className="flex justify-between items-start mb-6">
            <span className="bg-stark-black text-stark-white px-3 py-1 font-bold text-sm tracking-tighter">
              YEAR: {year}
            </span>
            <span className="text-concrete font-bold">{code}</span>
          </div>

          <h3 className="text-4xl md:text-5xl font-black mb-6 leading-none font-headline">
            {title}
          </h3>

          <p className="text-lg leading-tight mb-10 border-t-2 border-stark-black pt-6">
            {description}
          </p>

          <button className="w-full bg-safety-orange text-stark-black py-4 font-black uppercase tracking-widest flex items-center justify-center gap-4 group cursor-pointer">
            Learn More
            <span className="material-symbols-outlined text-2xl transition-transform group-hover:translate-x-2">
              arrow_forward
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
