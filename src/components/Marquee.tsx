import React from "react";
import { motion } from "framer-motion";

const items = [
  "Livraison 48h",
  "Sans stock",
  "Paiement securise",
  "Retours gratuits",
  "API fournisseur",
  "Support 24/7",
  "Qualite premium",
  "Prix imbattables",
];

const Marquee: React.FC = () => {
  const doubled = [...items, ...items];

  return (
    <div className="bg-[#E60023] py-4 overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-12"
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="text-white font-bold text-sm sm:text-base uppercase tracking-widest flex items-center gap-12"
          >
            {item}
            <span className="text-[#FFC0CB]">&#9670;</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
