import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, categories } from "../data/mockData";
import ProductCard from "./ProductCard";

const filters = [
  { id: "all", label: "Tous" },
  ...categories.map((c) => ({ id: c.id, label: c.label })),
];

const ProductSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortOpen, setSortOpen] = useState(false);

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section id="catalogue" className="py-20 sm:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#E60023] font-bold text-sm uppercase tracking-widest">
            Catalogue
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black text-black">
            Produits tendance
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
            Filtrez, triez et decouvrez notre selection dropshipping mise a jour
            en temps reel.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {filters.map((f) => (
              <motion.button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === f.id
                    ? "bg-black text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-[#FFC0CB]/40 border border-gray-200"
                }`}
              >
                {f.label}
              </motion.button>
            ))}
          </div>

          <div className="relative self-center sm:self-auto">
            <button
              type="button"
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-700 hover:border-[#E60023] transition-colors"
            >
              Trier par
              <svg className={`w-4 h-4 transition-transform ${sortOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20"
                >
                  {["Prix croissant", "Prix decroissant", "Meilleures notes", "Nouveautes"].map(
                    (opt) => (
                      <li key={opt}>
                        <button
                          type="button"
                          onClick={() => setSortOpen(false)}
                          className="w-full text-left px-4 py-3 text-sm hover:bg-[#FFC0CB]/30 transition-colors"
                        >
                          {opt}
                        </button>
                      </li>
                    )
                  )}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            className="px-10 py-4 rounded-full border-2 border-black text-black font-bold hover:bg-black hover:text-white transition-all"
          >
            Voir tous les produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductSection;
