import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Filter, Grid, List } from 'lucide-react';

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

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isVisible, setIsVisible] = useState(false);

  const categories = ['Tous', 'Cartes Graphiques', 'Processeurs', 'Mémoire RAM', 'Stockage', 'Périphériques'];

  const products = [
    {
      id: 1,
      name: 'RTX 4090 Gaming X Trio',
      category: 'Cartes Graphiques',
      price: 1899,
      originalPrice: 2299,
      rating: 5,
      image: '',
      badge: 'Nouveauté',
    },
    {
      id: 2,
      name: 'Intel Core i9-14900K',
      category: 'Processeurs',
      price: 649,
      originalPrice: 799,
      rating: 5,
      image: '',
      badge: 'Best Seller',
      badgeColor: 'bg-green-500',
    },
    {
      id: 3,
      name: 'Corsair Dominator 32GB DDR5',
      category: 'Mémoire RAM',
      price: 399,
      rating: 4,
      image: '',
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
      id: 5,
      name: 'Logitech G Pro X Superlight',
      category: 'Périphériques',
      price: 149,
      rating: 4,
      image: '',
    },
    {
      id: 6,
      name: 'RTX 4080 Super Gaming',
      category: 'Cartes Graphiques',
      price: 1199,
      rating: 5,
      image: '',
    },
  ];

  const filteredProducts = activeCategory === 'Tous' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('catalog');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="catalog" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              Notre Catalogue
            </span>
          </h2>
          <p className="text-xl text-blue-200 opacity-80 max-w-2xl mx-auto">
            Découvrez notre sélection premium de composants gaming haute performance
          </p>
        </div>

        {/* Filters & View Controls */}
        <div className={`flex flex-col lg:flex-row justify-between items-center mb-12 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-6 lg:mb-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 interactive ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center space-x-4">
            <div className="flex bg-white/10 backdrop-blur-xl border border-white/20 rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-all interactive ${
                  viewMode === 'grid' 
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white' 
                    : 'text-blue-200 hover:text-white'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-all interactive ${
                  viewMode === 'list' 
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white' 
                    : 'text-blue-200 hover:text-white'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            
            <button className="px-4 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white hover:bg-white/20 transition-all interactive flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filtrer</span>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-8 transition-all duration-1000 delay-500 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        } ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button className="px-8 py-4 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 interactive">
            Voir Plus de Produits
          </button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-gradient-to-l from-[#4F9EFF] to-[#0061D8] rounded-full opacity-10 blur-3xl"></div>
    </section>
  );
};

export default ProductCatalog;