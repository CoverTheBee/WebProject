import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { Percent, Clock, Star } from 'lucide-react';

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

interface PromotionsPageProps {
  onAddToCart: (product: Product) => void;
}

const PromotionsPage: React.FC<PromotionsPageProps> = ({ onAddToCart }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  const promotionalProducts = [
    {
      id: 1,
      name: 'RTX 4090 Gaming X Trio',
      category: 'Cartes Graphiques',
      price: 1899,
      originalPrice: 2299,
      rating: 5,
      image: '',
      badge: 'Flash Sale',
      badgeColor: 'bg-red-500',
    },
    {
      id: 4,
      name: 'Samsung 990 Pro 2TB SSD',
      category: 'Stockage',
      price: 299,
      originalPrice: 399,
      rating: 5,
      image: '',
      badge: 'Promotion',
      badgeColor: 'bg-red-500',
    },
    {
      id: 7,
      name: 'AMD Ryzen 9 7950X',
      category: 'Processeurs',
      price: 599,
      originalPrice: 699,
      rating: 5,
      image: '',
      badge: 'Promotion',
      badgeColor: 'bg-red-500',
    },
    {
      id: 10,
      name: 'RTX 4070 Ti Super',
      category: 'Cartes Graphiques',
      price: 899,
      originalPrice: 1099,
      rating: 5,
      image: '',
      badge: 'Promo Week',
      badgeColor: 'bg-orange-500',
    },
    {
      id: 11,
      name: 'G.Skill Trident Z5 64GB DDR5',
      category: 'Mémoire RAM',
      price: 449,
      originalPrice: 599,
      rating: 4,
      image: '',
      badge: 'Liquidation',
      badgeColor: 'bg-purple-500',
    },
    {
      id: 12,
      name: 'ASUS ROG Strix 850W Gold',
      category: 'Alimentation',
      price: 179,
      originalPrice: 229,
      rating: 5,
      image: '',
      badge: 'Déstockage',
      badgeColor: 'bg-yellow-500',
    },
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Promotions Exceptionnelles
            </span>
          </h1>
          <p className="text-xl text-blue-200 opacity-80 max-w-2xl mx-auto">
            Profitez de nos offres limitées sur une sélection de produits gaming premium
          </p>
        </div>

        {/* Flash Sale Banner */}
        <div className={`apple-premium rounded-2xl p-8 mb-12 transition-all duration-1000 delay-300 liquid-bubble animate-apple-glow ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-3 bg-red-500 rounded-full animate-pulse">
                <Percent className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Flash Sale</h2>
            </div>
            <p className="text-lg text-red-200 mb-6">Jusqu'à -40% sur une sélection de produits</p>
            
            {/* Countdown */}
            <div className="flex items-center justify-center space-x-6">
              <div className="text-center">
                <div className="w-16 h-16 apple-premium rounded-xl flex items-center justify-center mb-2 liquid-bubble">
                  <span className="text-2xl font-bold text-white">{timeLeft.days}</span>
                </div>
                <span className="text-sm text-blue-200">Jours</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 apple-premium rounded-xl flex items-center justify-center mb-2 liquid-bubble">
                  <span className="text-2xl font-bold text-white">{timeLeft.hours}</span>
                </div>
                <span className="text-sm text-blue-200">Heures</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 apple-premium rounded-xl flex items-center justify-center mb-2 liquid-bubble">
                  <span className="text-2xl font-bold text-white">{timeLeft.minutes}</span>
                </div>
                <span className="text-sm text-blue-200">Minutes</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 apple-premium rounded-xl flex items-center justify-center mb-2 liquid-bubble">
                  <span className="text-2xl font-bold text-white">{timeLeft.seconds}</span>
                </div>
                <span className="text-sm text-blue-200">Secondes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Promotion Categories */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="apple-premium rounded-2xl p-6 text-center hover:scale-101 transition-transform duration-500 ease-out liquid-effect liquid-bubble apple-shine">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Percent className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Flash Sales</h3>
            <p className="text-red-200">Jusqu'à -40%</p>
          </div>
          
          <div className="apple-premium rounded-2xl p-6 text-center hover:scale-101 transition-transform duration-500 ease-out liquid-effect liquid-bubble apple-shine">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Offres Limitées</h3>
            <p className="text-orange-200">Stock limité</p>
          </div>
          
          <div className="apple-premium rounded-2xl p-6 text-center hover:scale-101 transition-transform duration-500 ease-out liquid-effect liquid-bubble apple-shine">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Produits Premium</h3>
            <p className="text-purple-200">Sélection exclusive</p>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {promotionalProducts.map((product, index) => (
            <div
              key={product.id}
              className="transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className={`apple-premium rounded-2xl p-8 mt-16 text-center transition-all duration-1000 delay-900 liquid-bubble animate-apple-glow ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h3 className="text-2xl font-bold text-white mb-4">Ne ratez aucune promotion !</h3>
          <p className="text-blue-200 opacity-80 mb-6">
            Inscrivez-vous à notre newsletter pour être informé en avant-première de nos offres exclusives
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-full glass-input text-white placeholder-blue-200 focus:outline-none focus:border-[#4F9EFF] transition-all interactive liquid-bubble"
            />
            <button className="px-6 py-3 apple-premium text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all interactive liquid-effect liquid-bubble apple-micro-interaction">
              S'inscrire
            </button>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-red-500 to-orange-500 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-gradient-to-l from-yellow-500 to-red-500 rounded-full opacity-10 blur-3xl"></div>
    </div>
  );
};

export default PromotionsPage;