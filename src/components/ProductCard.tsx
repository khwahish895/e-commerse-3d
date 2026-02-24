import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scene } from './Scene';
import { Product } from '../types';
import { ShoppingCart, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 border border-black/5"
    >
      <div className="relative h-64 w-full mb-6 overflow-hidden rounded-2xl bg-gray-50">
        <Scene shape={product.shape} color={product.color} isHovered={isHovered} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              {product.category}
            </span>
            <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
          </div>
          <span className="text-lg font-bold text-black">${product.price}</span>
        </div>
        
        <p className="text-gray-500 text-sm line-clamp-2">
          {product.description}
        </p>

        <button
          onClick={() => onAddToCart(product)}
          className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-black text-white rounded-xl font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 active:scale-95"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};
