import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Choisissez vos produits",
    desc: "Parcourez notre catalogue synchronise avec les stocks fournisseur en temps reel.",
    color: "#E60023",
  },
  {
    num: "02",
    title: "Personnalisez votre boutique",
    desc: "Integrez les produits a votre site existant en respectant votre charte graphique.",
    color: "#FF6F00",
  },
  {
    num: "03",
    title: "Vendez sans stock",
    desc: "Les commandes sont transmises automatiquement au fournisseur via API REST.",
    color: "#4CAF50",
  },
  {
    num: "04",
    title: "Livraison express",
    desc: "Vos clients recoivent leurs colis en 48h avec suivi en temps reel.",
    color: "#FFC0CB",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-[#4CAF50] font-bold text-sm uppercase tracking-widest">
            Comment ca marche
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black text-black">
            Lancez-vous en 4 etapes
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] border border-gray-100 hover:shadow-xl transition-shadow group"
            >
              <span
                className="text-5xl sm:text-6xl font-black opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ color: step.color }}
              >
                {step.num}
              </span>
              <h3 className="mt-4 text-lg sm:text-xl font-bold text-black">{step.title}</h3>
              <p className="mt-3 text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              <motion.div
                className="mt-6 h-1 rounded-full"
                style={{ backgroundColor: step.color }}
                initial={{ width: 0 }}
                whileInView={{ width: "3rem" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
