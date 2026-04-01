"use client";

import { motion } from "framer-motion";
import DestinationCard from "./DestinationCard";

const DESTINATIONS = [
  {
    year: "1889",
    code: "FR_01",
    title: "Paris Exposition",
    description:
      "Witness the birth of the Iron Lady. A summer of gaslight, absinthe, and the dawn of the modern world.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAibvQbPGRakVtTJJdlBXvePvgYZ58fC0Z-1wCFXrY_SC0eOLYGwMshKQz7iqTRAr0ONkwhZ4W21HGsfrjG1sc00w3wqgH31jujstXiJGuKDYF0r6lSxJvKqgncEmtvMuWP7h_SeTJNMZPAAyUu3RpQfT1pETXiVZAtfJrJHa78g-0COm9qrWldJuK8Ft3zXz1UaReJjuE6QzMdntUVQderSSbkSGKIaGwC0056ZuoPf34fjn7NVE0r30u1U8IeDYythoG-vGe21fo",
    imageAlt: "Vintage sepia-toned Paris street scene",
    reversed: false,
  },
  {
    year: "-65M",
    code: "FR_02",
    title: "The Cretaceous",
    description:
      "The ultimate wilderness. Experience the terrestrial giants in a landscape of primordial majesty and danger.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBUstC1uRPQhRoxCqftmoxRTCpc4fMA6ikA7vzfXEmj77NN5j9kGAMoyNqqigi6MYOeauV_E4tqrEwJM3kpd1qNYZiBdKVqeklgnPfYNaBZCEZjdo76JzA_-pCzYqxAavRdn-N8B9ca9MIUnfst9sC5Qtc3vaxaDoGC4znv-QtkEOgWUJ4lZlvwLMb24zwm2gbJzuQhj6bEEgCLLNLGAFfZx3OutY-MtfU5ImQW6FqaFHlmbvqs_Xy_Ofk0WqnqSupGQPZJosle4-c",
    imageAlt: "Lush prehistoric jungle",
    reversed: true,
  },
  {
    year: "1504",
    code: "FR_03",
    title: "Florence High",
    description:
      "Walk the cobblestones with Da Vinci and Michelangelo. An era where human potential touched the divine.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA2LpMPJHPmN5V14zTbVWFBLXCQ4YCvILWvfVaD6PjnTPdTC5qxz3lKLJJH9o4BA3WhA63FGwpPhO51bmb873rPyua0B7ncmmi0Q2Et5AArt82ffdb5in0JdGSWkdZSBBQHMAjTZMh8Gv1lHYpbgm2Yogqk6mZwejrNzJ9jHt9QfgYqwmX9kEa11l_VJ6xF2AR3nUmbiwC0o7t5snm136W9Ztnu1tEmcSzNRIA-XGRoOxpZegDoGKqbIr2oUBHV8AFyafu45pW6mCo",
    imageAlt: "Golden hour view of the Duomo in Florence",
    reversed: false,
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-32 px-6 md:px-12 bg-raw-gray">
      <motion.div
        className="mb-24 flex flex-col md:flex-row md:items-end gap-6 border-b-[6px] border-stark-white pb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-6xl md:text-8xl font-black leading-none font-headline">
          Curated
          <br />
          Epochs
        </h2>
        <div className="text-safety-orange text-lg font-bold">
          [ ARCHIVE_INDEX: 001-003 ]
        </div>
      </motion.div>

      <div className="space-y-48">
        {DESTINATIONS.map((dest) => (
          <DestinationCard key={dest.code} {...dest} />
        ))}
      </div>
    </section>
  );
}
