import React from "react";
import { motion } from "framer-motion";
import { stats } from "../data/mockData";

const StatsBanner: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#E60023] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-[#FFC0CB] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <p className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-white/80 text-xs sm:text-sm font-medium uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;
