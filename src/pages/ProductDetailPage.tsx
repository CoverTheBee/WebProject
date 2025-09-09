import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Heart, Star, Check, Truck, Shield, RotateCcw, Share2, Minus, Plus } from 'lucide-react';
import { getProductById, Product } from '../data/products';

interface ProductDetailPageProps {
  onAddToCart: (product: Product) => void;
  productId?: number;
  onNavigate?: (page: string) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onAddToCart, productId, onNavigate }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (productId) {
      const productData = getProductById(productId);
      if (productData) {
        setProduct(productData);
        setIsVisible(true);
      } else if (onNavigate) {
        onNavigate('products');
      }
    }
  }, [productId, onNavigate]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Chargement du produit...</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Breadcrumb */}
        <div className={`flex items-center space-x-2 mb-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button
            onClick={() => onNavigate && onNavigate('products')}
            className="flex items-center space-x-2 text-blue-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux produits</span>
          </button>
          <span className="text-blue-200">/</span>
          <span className="text-blue-200">{product.category}</span>
          <span className="text-blue-200">/</span>
          <span className="text-white">{product.name}</span>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Images Section */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="aspect-square bg-gradient-to-br from-[#0061D8]/20 to-[#4F9EFF]/20 rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden relative">
              {product.images[selectedImage] ? (
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-32 h-32 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-lg shadow-xl flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {product.category.substring(0, 3).toUpperCase()}
                  </span>
                </div>
              )}
              
              {/* Badge */}
              {product.badge && (
                <div className={`absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-bold text-white shadow-lg z-10 ${
                  product.badgeColor || 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF]'
                }`}>
                  {product.badge}
                </div>
              )}

              {/* Discount Badge */}
              {discount > 0 && (
                <div className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-10">
                  -{discount}%
                </div>
              )}

              {/* Favorite Button */}
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`absolute bottom-6 right-6 p-3 rounded-full backdrop-blur-xl border border-white/20 transition-all duration-300 z-10 interactive ${
                  isLiked ? 'bg-red-500 border-red-500' : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <Heart className={`w-6 h-6 ${isLiked ? 'text-white fill-current' : 'text-white'}`} />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg border-2 transition-all duration-300 ${
                    selectedImage === index
                      ? 'border-[#4F9EFF] bg-white/10'
                      : 'border-white/20 hover:border-white/40'
                  }`}
                >
                  {image ? (
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-lg flex items-center justify-center">
                      <span className="text-xs font-bold text-white">
                        {product.category.substring(0, 2).toUpperCase()}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="space-y-8">
            {/* Product Header */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-blue-200 text-sm">{product.brand}</span>
                <span className="text-blue-200">•</span>
                <span className="text-blue-200 text-sm">{product.category}</span>
              </div>
              
              <h1 className="text-4xl font-bold text-white mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-5 h-5 ${
                        i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-400'
                      }`}
                    />
                  ))}
                  <span className="text-white ml-2">({product.rating}/5)</span>
                </div>
                <span className="text-blue-200">•</span>
                <span className="text-blue-200">
                  {product.inStock ? `${product.stockQuantity} en stock` : 'Rupture de stock'}
                </span>
              </div>

              <p className="text-lg text-blue-200 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price Section */}
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-4xl font-bold text-white">{product.price}€</span>
                  {product.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through opacity-60">
                      {product.originalPrice}€
                    </span>
                  )}
                </div>
                <button className="p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white/20 transition-all interactive">
                  <Share2 className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-white font-medium">Quantité:</span>
                <div className="flex items-center space-x-2 apple-premium rounded-full p-1 liquid-bubble">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-full hover:bg-white/20 transition-all interactive"
                  >
                    <Minus className="w-4 h-4 text-white" />
                  </button>
                  <span className="text-white font-medium px-4">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="p-2 rounded-full hover:bg-white/20 transition-all interactive"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 interactive liquid-effect liquid-bubble apple-micro-interaction ${
                  product.inStock
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white hover:shadow-lg hover:shadow-blue-500/30'
                    : 'bg-gray-600 text-gray-300 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>
                    {product.inStock ? 'Ajouter au panier' : 'Rupture de stock'}
                  </span>
                </div>
              </button>
            </div>

            {/* Features */}
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-xl font-bold text-white mb-4">Caractéristiques principales</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-blue-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping & Warranty */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="apple-premium rounded-xl p-4 liquid-bubble text-center">
                <Truck className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h4 className="text-white font-semibold mb-1">Livraison gratuite</h4>
                <p className="text-blue-200 text-sm">Dès 50€ d'achat</p>
              </div>
              <div className="apple-premium rounded-xl p-4 liquid-bubble text-center">
                <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h4 className="text-white font-semibold mb-1">Garantie</h4>
                <p className="text-blue-200 text-sm">{product.warranty}</p>
              </div>
              <div className="apple-premium rounded-xl p-4 liquid-bubble text-center">
                <RotateCcw className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h4 className="text-white font-semibold mb-1">Retour facile</h4>
                <p className="text-blue-200 text-sm">30 jours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className={`mt-16 space-y-12 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Description */}
          <div className="apple-premium rounded-2xl p-8 liquid-bubble">
            <h2 className="text-2xl font-bold text-white mb-6">Description détaillée</h2>
            <p className="text-blue-200 leading-relaxed text-lg">
              {product.longDescription}
            </p>
          </div>

          {/* Specifications */}
          <div className="apple-premium rounded-2xl p-8 liquid-bubble">
            <h2 className="text-2xl font-bold text-white mb-6">Spécifications techniques</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-blue-200 font-medium">{key}:</span>
                  <span className="text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-xl font-bold text-white mb-4">Informations produit</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-blue-200">Marque:</span>
                  <span className="text-white">{product.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Poids:</span>
                  <span className="text-white">{product.weight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Dimensions:</span>
                  <span className="text-white">{product.dimensions}</span>
                </div>
                {product.color && (
                  <div className="flex justify-between">
                    <span className="text-blue-200">Couleur:</span>
                    <span className="text-white">{product.color}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-xl font-bold text-white mb-4">Compatibilité</h3>
              <div className="space-y-2">
                {product.compatibility?.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-blue-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-gradient-to-l from-[#4F9EFF] to-[#0061D8] rounded-full opacity-10 blur-3xl"></div>
    </div>
  );
};

export default ProductDetailPage;
