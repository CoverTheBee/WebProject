import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  badge?: string;
  badgeColor?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onNavigate?: (page: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onNavigate }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleCardClick = () => {
    if (onNavigate) {
      onNavigate(`product-${product.id}`);
    }
  };

  return (
    <div 
      className={`product-card relative group bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transition-all duration-700 ease-out hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-101 hover:border-[#4F9EFF]/50 cursor-pointer ${
        isHovered ? 'bg-white/10' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Product Badge */}
      {product.badge && (
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg z-10 ${
          product.badgeColor || 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF]'
        }`}>
          {product.badge}
        </div>
      )}

      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg z-10">
          -{discount}%
        </div>
      )}

      {/* Favorite Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsLiked(!isLiked);
        }}
        className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-xl border border-white/20 transition-all duration-300 z-10 interactive ${
          discount > 0 ? 'top-16' : ''
        } ${
          isLiked ? 'bg-red-500 border-red-500' : 'bg-white/10 hover:bg-white/20'
        }`}
      >
        <Heart className={`w-4 h-4 ${isLiked ? 'text-white fill-current' : 'text-white'}`} />
      </button>

      {/* Product Image */}
      <div className="aspect-square bg-gradient-to-br from-[#0061D8]/20 to-[#4F9EFF]/20 rounded-xl mb-4 flex items-center justify-center border border-white/10 overflow-hidden relative">
        {/* Placeholder for product image */}
        <div className="w-24 h-24 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-lg shadow-xl flex items-center justify-center">
          <span className="text-xl font-bold text-white">
            {product.category.substring(0, 3).toUpperCase()}
          </span>
        </div>
        
        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-black/50 flex items-center justify-center space-x-4 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            className="p-3 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full hover:bg-white/30 transition-all interactive"
          >
            <Eye className="w-5 h-5 text-white" />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="p-3 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all interactive"
          >
            <ShoppingCart className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        <div>
          <p className="text-sm text-blue-200 opacity-80">{product.category}</p>
          <h3 className="text-lg font-semibold text-white group-hover:text-blue-100 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i}
              className={`w-4 h-4 ${
                i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-400'
              }`}
            />
          ))}
          <span className="text-sm text-blue-200 ml-2">({product.rating})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-white">{product.price}€</span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through opacity-60">
                {product.originalPrice}€
              </span>
            )}
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="px-4 py-2 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 interactive opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
          >
            Ajouter
          </button>
        </div>
      </div>

      {/* Neon glow effect on hover */}
      <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
        isHovered ? 'shadow-2xl shadow-blue-500/30' : ''
      }`} style={{
        background: isHovered 
          ? 'linear-gradient(135deg, rgba(0, 97, 216, 0.1) 0%, rgba(79, 158, 255, 0.1) 100%)'
          : 'transparent'
      }} />
    </div>
  );
};

export default ProductCard;