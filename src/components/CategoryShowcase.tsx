import React from "react";
import { motion } from "framer-motion";
import { categories } from "../data/mockData";

const CategoryShowcase: React.FC = () => {
  return (
    <section id="categories" className="py-20 sm:py-28 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#E60023_0%,_transparent_50%)] opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-[#FF6F00] font-bold text-sm uppercase tracking-widest">
            Categories
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Explorez par univers
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#catalogue"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <motion.span
                  className="inline-block w-8 h-1 bg-[#E60023] mb-3 group-hover:w-16 transition-all duration-300"
                />
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#FF6F00] transition-colors">
                  {cat.label}
                </h3>
                <p className="text-white/60 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Decouvrir la collection
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
