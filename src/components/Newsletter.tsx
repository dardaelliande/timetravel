"use client";

import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section id="newsletter" className="py-40 bg-stark-black border-y-[6px] border-concrete">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-start">
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-6xl md:text-8xl font-black mb-8 leading-none font-headline">
            Join the <br />
            <span className="text-safety-orange underline decoration-8 underline-offset-8">
              Chronos Archives
            </span>
          </h2>
          <p className="text-xl font-bold text-white max-w-lg">
            Receive seasonal bulletins on newly stabilized temporal corridors and
            exclusive invitations to gala events across history.
          </p>
        </motion.div>

        <motion.div
          className="flex-1 w-full bg-concrete p-1"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form
            className="bg-stark-black p-8 brutalist-border"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="mb-8">
              <label className="block text-xs uppercase font-black text-safety-orange mb-2">
                Input_Essence_String
              </label>
              <input
                type="email"
                placeholder="Email@Terminal.local"
                className="w-full bg-raw-gray border-4 border-stark-white py-6 px-4 text-stark-white placeholder:text-concrete focus:border-safety-orange focus:outline-none text-lg font-body"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-stark-white text-stark-black py-6 font-black text-xl uppercase hover:bg-safety-orange transition-all cursor-pointer"
            >
              Subscribe_Process
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
