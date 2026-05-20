import React from "react";
import { motion } from "framer-motion";

const Newsletter: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80"
            alt="Shopping en ligne"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />

          <div className="relative px-6 py-14 sm:px-12 sm:py-20 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left max-w-lg">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
                -15% sur votre premiere commande
              </h2>
              <p className="mt-3 text-white/70 text-sm sm:text-base">
                Inscrivez-vous a notre newsletter et recevez les offres exclusives
                dropshipping chaque semaine.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 px-5 py-4 rounded-full bg-white/10 backdrop-blur border border-white/30 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#FF6F00] transition-colors"
                readOnly
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="px-8 py-4 rounded-full bg-[#4CAF50] text-white font-bold text-sm whitespace-nowrap hover:bg-[#43a047] transition-colors"
              >
                Recevoir l&apos;offre
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
