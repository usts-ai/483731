import React from "react";
import { motion } from "framer-motion";
import { Product } from "../data/mockData";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const discount =
    product.oldPrice &&
    Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#E60023]/15 transition-shadow"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#FFC0CB]/20">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#E60023] text-white text-xs font-bold">
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#4CAF50] text-white text-xs font-bold">
            -{discount}%
          </span>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          type="button"
          className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
          aria-label="Ajouter au panier"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </motion.button>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-xs text-[#FF6F00] font-semibold uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-bold text-black text-sm sm:text-base line-clamp-1 group-hover:text-[#E60023] transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-[#FF6F00]" : "text-gray-200"}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-gray-400 ml-1">{product.rating}</span>
        </div>
        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-lg sm:text-xl font-black text-[#E60023]">
            {product.price.toFixed(2)} EUR
          </span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              {product.oldPrice.toFixed(2)} EUR
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
