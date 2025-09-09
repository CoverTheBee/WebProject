import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter, Grid, List, Search } from 'lucide-react';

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

interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
  onNavigate?: (page: string) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onAddToCart, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [sortBy, setSortBy] = useState('name');
  const [isVisible, setIsVisible] = useState(false);

  const categories = ['Tous', 'Cartes Graphiques', 'Processeurs', 'Mémoire RAM', 'Stockage', 'Périphériques', 'Refroidissement', 'Alimentation', 'Boîtiers', 'Cartes Mères', 'Câbles & Accessoires'];

  const products = [
    // Cartes Graphiques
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
      name: 'RTX 4080 Super Gaming',
      category: 'Cartes Graphiques',
      price: 1199,
      rating: 5,
      image: '',
    },
    {
      id: 3,
      name: 'RTX 4070 Ti Super',
      category: 'Cartes Graphiques',
      price: 899,
      originalPrice: 999,
      rating: 4,
      image: '',
      badge: 'Promotion',
      badgeColor: 'bg-red-500',
    },
    {
      id: 4,
      name: 'RTX 4070 Gaming',
      category: 'Cartes Graphiques',
      price: 699,
      rating: 4,
      image: '',
    },
    {
      id: 5,
      name: 'RX 7900 XTX',
      category: 'Cartes Graphiques',
      price: 1099,
      rating: 4,
      image: '',
    },
    {
      id: 6,
      name: 'RX 7800 XT',
      category: 'Cartes Graphiques',
      price: 599,
      rating: 4,
      image: '',
    },

    // Processeurs
    {
      id: 7,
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
      id: 8,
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
      id: 9,
      name: 'Intel Core i7-14700K',
      category: 'Processeurs',
      price: 449,
      rating: 4,
      image: '',
    },
    {
      id: 10,
      name: 'AMD Ryzen 7 7800X3D',
      category: 'Processeurs',
      price: 399,
      rating: 5,
      image: '',
      badge: 'Gaming',
      badgeColor: 'bg-purple-500',
    },
    {
      id: 11,
      name: 'Intel Core i5-14600K',
      category: 'Processeurs',
      price: 299,
      rating: 4,
      image: '',
    },
    {
      id: 12,
      name: 'AMD Ryzen 5 7600X',
      category: 'Processeurs',
      price: 249,
      rating: 4,
      image: '',
    },

    // Mémoire RAM
    {
      id: 13,
      name: 'Corsair Dominator 32GB DDR5-6000',
      category: 'Mémoire RAM',
      price: 399,
      rating: 4,
      image: '',
    },
    {
      id: 14,
      name: 'G.Skill Trident Z5 32GB DDR5-5600',
      category: 'Mémoire RAM',
      price: 299,
      rating: 4,
      image: '',
    },
    {
      id: 15,
      name: 'Corsair Vengeance 16GB DDR5-4800',
      category: 'Mémoire RAM',
      price: 149,
      rating: 4,
      image: '',
    },
    {
      id: 16,
      name: 'G.Skill Ripjaws 64GB DDR5-6000',
      category: 'Mémoire RAM',
      price: 599,
      rating: 5,
      image: '',
      badge: 'Pro',
      badgeColor: 'bg-blue-500',
    },

    // Stockage
    {
      id: 17,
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
      id: 18,
      name: 'WD Black SN850X 1TB SSD',
      category: 'Stockage',
      price: 199,
      rating: 4,
      image: '',
    },
    {
      id: 19,
      name: 'Crucial P5 Plus 2TB SSD',
      category: 'Stockage',
      price: 249,
      rating: 4,
      image: '',
    },
    {
      id: 20,
      name: 'Seagate FireCuda 4TB HDD',
      category: 'Stockage',
      price: 149,
      rating: 4,
      image: '',
    },
    {
      id: 21,
      name: 'Samsung 980 Pro 1TB SSD',
      category: 'Stockage',
      price: 179,
      rating: 4,
      image: '',
    },

    // Périphériques
    {
      id: 22,
      name: 'Logitech G Pro X Superlight',
      category: 'Périphériques',
      price: 149,
      rating: 4,
      image: '',
    },
    {
      id: 23,
      name: 'Razer DeathAdder V3 Pro',
      category: 'Périphériques',
      price: 129,
      rating: 4,
      image: '',
    },
    {
      id: 24,
      name: 'Corsair K100 RGB',
      category: 'Périphériques',
      price: 199,
      rating: 4,
      image: '',
    },
    {
      id: 25,
      name: 'SteelSeries Arctis Pro',
      category: 'Périphériques',
      price: 179,
      rating: 4,
      image: '',
    },
    {
      id: 26,
      name: 'ASUS ROG Swift 27" 1440p',
      category: 'Périphériques',
      price: 599,
      rating: 5,
      image: '',
      badge: 'Gaming',
      badgeColor: 'bg-purple-500',
    },

    // Refroidissement
    {
      id: 27,
      name: 'Corsair H150i Elite Capellix',
      category: 'Refroidissement',
      price: 199,
      rating: 4,
      image: '',
    },
    {
      id: 28,
      name: 'NZXT Kraken Z73',
      category: 'Refroidissement',
      price: 249,
      rating: 4,
      image: '',
    },
    {
      id: 29,
      name: 'Noctua NH-D15',
      category: 'Refroidissement',
      price: 99,
      rating: 5,
      image: '',
      badge: 'Silencieux',
      badgeColor: 'bg-gray-500',
    },
    {
      id: 30,
      name: 'Cooler Master Hyper 212',
      category: 'Refroidissement',
      price: 49,
      rating: 4,
      image: '',
    },
    {
      id: 31,
      name: 'Arctic Liquid Freezer II 360',
      category: 'Refroidissement',
      price: 119,
      rating: 4,
      image: '',
    },

    // Alimentation
    {
      id: 32,
      name: 'Corsair RM850x 80+ Gold',
      category: 'Alimentation',
      price: 149,
      rating: 5,
      image: '',
    },
    {
      id: 33,
      name: 'Seasonic Focus GX-1000 80+ Gold',
      category: 'Alimentation',
      price: 199,
      rating: 5,
      image: '',
    },
    {
      id: 34,
      name: 'EVGA SuperNOVA 750W 80+ Gold',
      category: 'Alimentation',
      price: 129,
      rating: 4,
      image: '',
    },
    {
      id: 35,
      name: 'Corsair HX1200i 80+ Platinum',
      category: 'Alimentation',
      price: 299,
      rating: 5,
      image: '',
      badge: 'Premium',
      badgeColor: 'bg-yellow-500',
    },
    {
      id: 36,
      name: 'Cooler Master V850 SFX',
      category: 'Alimentation',
      price: 179,
      rating: 4,
      image: '',
    },

    // Boîtiers
    {
      id: 37,
      name: 'Fractal Design Define 7',
      category: 'Boîtiers',
      price: 199,
      rating: 4,
      image: '',
    },
    {
      id: 38,
      name: 'Corsair 4000D Airflow',
      category: 'Boîtiers',
      price: 99,
      rating: 4,
      image: '',
    },
    {
      id: 39,
      name: 'Lian Li PC-O11 Dynamic',
      category: 'Boîtiers',
      price: 149,
      rating: 5,
      image: '',
      badge: 'Showcase',
      badgeColor: 'bg-cyan-500',
    },
    {
      id: 40,
      name: 'NZXT H7 Flow',
      category: 'Boîtiers',
      price: 129,
      rating: 4,
      image: '',
    },
    {
      id: 41,
      name: 'Cooler Master MasterBox TD500',
      category: 'Boîtiers',
      price: 89,
      rating: 4,
      image: '',
    },
    {
      id: 42,
      name: 'Phanteks Eclipse P500A',
      category: 'Boîtiers',
      price: 119,
      rating: 4,
      image: '',
    },

    // Cartes Mères
    {
      id: 43,
      name: 'ASUS ROG Strix Z790-E Gaming',
      category: 'Cartes Mères',
      price: 399,
      rating: 5,
      image: '',
      badge: 'Gaming',
      badgeColor: 'bg-purple-500',
    },
    {
      id: 44,
      name: 'MSI MPG X670E Carbon',
      category: 'Cartes Mères',
      price: 349,
      rating: 4,
      image: '',
    },
    {
      id: 45,
      name: 'Gigabyte B650 Aorus Elite',
      category: 'Cartes Mères',
      price: 199,
      rating: 4,
      image: '',
    },
    {
      id: 46,
      name: 'ASRock B760M Pro RS',
      category: 'Cartes Mères',
      price: 129,
      rating: 4,
      image: '',
    },
    {
      id: 47,
      name: 'ASUS TUF Gaming X570-Plus',
      category: 'Cartes Mères',
      price: 179,
      rating: 4,
      image: '',
    },
    {
      id: 48,
      name: 'MSI MAG B550 Tomahawk',
      category: 'Cartes Mères',
      price: 149,
      rating: 4,
      image: '',
    },

    // Câbles & Accessoires
    {
      id: 49,
      name: 'CableMod Pro Câbles Sleeved',
      category: 'Câbles & Accessoires',
      price: 89,
      rating: 4,
      image: '',
    },
    {
      id: 50,
      name: 'Lian Li Strimer Plus V2',
      category: 'Câbles & Accessoires',
      price: 69,
      rating: 4,
      image: '',
      badge: 'RGB',
      badgeColor: 'bg-pink-500',
    },
    {
      id: 51,
      name: 'Thermal Grizzly Kryonaut',
      category: 'Câbles & Accessoires',
      price: 19,
      rating: 5,
      image: '',
    },
    {
      id: 52,
      name: 'Corsair Commander Pro',
      category: 'Câbles & Accessoires',
      price: 79,
      rating: 4,
      image: '',
    },
    {
      id: 53,
      name: 'NZXT Internal USB Hub',
      category: 'Câbles & Accessoires',
      price: 29,
      rating: 4,
      image: '',
    },
    {
      id: 54,
      name: 'Antec PSU Power Supply Tester',
      category: 'Câbles & Accessoires',
      price: 39,
      rating: 4,
      image: '',
    },

    // PRODUITS BAS DE GAMME - CARTES GRAPHIQUES
    {
      id: 55,
      name: 'GTX 1660 Super Gaming',
      category: 'Cartes Graphiques',
      price: 199,
      originalPrice: 249,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 56,
      name: 'RX 6600 XT',
      category: 'Cartes Graphiques',
      price: 179,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 57,
      name: 'GTX 1650 Gaming',
      category: 'Cartes Graphiques',
      price: 149,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 58,
      name: 'RX 6500 XT',
      category: 'Cartes Graphiques',
      price: 129,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 59,
      name: 'GTX 1050 Ti',
      category: 'Cartes Graphiques',
      price: 99,
      rating: 3,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - PROCESSEURS
    {
      id: 60,
      name: 'Intel Core i3-12100F',
      category: 'Processeurs',
      price: 89,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 61,
      name: 'AMD Ryzen 5 5600G',
      category: 'Processeurs',
      price: 119,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 62,
      name: 'Intel Core i3-10100F',
      category: 'Processeurs',
      price: 69,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 63,
      name: 'AMD Ryzen 3 3200G',
      category: 'Processeurs',
      price: 79,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 64,
      name: 'Intel Pentium Gold G6400',
      category: 'Processeurs',
      price: 49,
      rating: 2,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - MÉMOIRE RAM
    {
      id: 65,
      name: 'Corsair Vengeance LPX 8GB DDR4-3200',
      category: 'Mémoire RAM',
      price: 39,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 66,
      name: 'G.Skill Aegis 8GB DDR4-3000',
      category: 'Mémoire RAM',
      price: 35,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 67,
      name: 'Crucial Ballistix 16GB DDR4-3200',
      category: 'Mémoire RAM',
      price: 69,
      rating: 4,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 68,
      name: 'Kingston Fury Beast 8GB DDR4-2666',
      category: 'Mémoire RAM',
      price: 29,
      rating: 3,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - STOCKAGE
    {
      id: 69,
      name: 'Kingston A400 240GB SSD',
      category: 'Stockage',
      price: 29,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 70,
      name: 'Crucial BX500 480GB SSD',
      category: 'Stockage',
      price: 49,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 71,
      name: 'WD Blue 1TB HDD',
      category: 'Stockage',
      price: 39,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 72,
      name: 'Seagate BarraCuda 500GB HDD',
      category: 'Stockage',
      price: 25,
      rating: 3,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },
    {
      id: 73,
      name: 'SanDisk SSD Plus 120GB',
      category: 'Stockage',
      price: 19,
      rating: 2,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - CARTES MÈRES
    {
      id: 74,
      name: 'MSI B450M Pro-VDH Max',
      category: 'Cartes Mères',
      price: 69,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 75,
      name: 'Gigabyte B460M DS3H',
      category: 'Cartes Mères',
      price: 79,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 76,
      name: 'ASRock A320M-HDV',
      category: 'Cartes Mères',
      price: 49,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 77,
      name: 'MSI H310M Pro-VD',
      category: 'Cartes Mères',
      price: 59,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 78,
      name: 'ASRock H110M-DGS',
      category: 'Cartes Mères',
      price: 39,
      rating: 2,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - ALIMENTATION
    {
      id: 79,
      name: 'Corsair CV450 80+ Bronze',
      category: 'Alimentation',
      price: 49,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 80,
      name: 'EVGA 500W 80+ White',
      category: 'Alimentation',
      price: 39,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 81,
      name: 'Cooler Master Elite V3 400W',
      category: 'Alimentation',
      price: 29,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 82,
      name: 'Thermaltake Smart 500W',
      category: 'Alimentation',
      price: 35,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 83,
      name: 'Antec VP450P 450W',
      category: 'Alimentation',
      price: 25,
      rating: 2,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - REFROIDISSEMENT
    {
      id: 84,
      name: 'Cooler Master Hyper 212 Evo',
      category: 'Refroidissement',
      price: 29,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 85,
      name: 'Arctic Freezer 7 X',
      category: 'Refroidissement',
      price: 19,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 86,
      name: 'Deepcool GAMMAXX 400',
      category: 'Refroidissement',
      price: 24,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 87,
      name: 'Stock Intel/AMD',
      category: 'Refroidissement',
      price: 0,
      rating: 2,
      image: '',
      badge: 'Inclus',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - BOÎTIERS
    {
      id: 88,
      name: 'Cooler Master MasterBox Q300L',
      category: 'Boîtiers',
      price: 49,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 89,
      name: 'Fractal Design Core 1000',
      category: 'Boîtiers',
      price: 39,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 90,
      name: 'Antec VSK3000E',
      category: 'Boîtiers',
      price: 29,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 91,
      name: 'Cooler Master Elite 130',
      category: 'Boîtiers',
      price: 35,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 92,
      name: 'Rosewill FBM-X1',
      category: 'Boîtiers',
      price: 19,
      rating: 2,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - PÉRIPHÉRIQUES
    {
      id: 93,
      name: 'Logitech M100 Souris',
      category: 'Périphériques',
      price: 9,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 94,
      name: 'Redragon K552 Clavier',
      category: 'Périphériques',
      price: 39,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 95,
      name: 'Corsair HS35 Casque',
      category: 'Périphériques',
      price: 29,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 96,
      name: 'AOC 24B1XH Écran 24"',
      category: 'Périphériques',
      price: 99,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 97,
      name: 'Logitech K120 Clavier',
      category: 'Périphériques',
      price: 12,
      rating: 3,
      image: '',
      badge: 'Ultra Budget',
      badgeColor: 'bg-gray-500',
    },

    // PRODUITS BAS DE GAMME - CÂBLES & ACCESSOIRES
    {
      id: 98,
      name: 'Câbles SATA 3',
      category: 'Câbles & Accessoires',
      price: 5,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 99,
      name: 'Pâte Thermique Arctic MX-4',
      category: 'Câbles & Accessoires',
      price: 8,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 100,
      name: 'Ventilateurs 120mm x2',
      category: 'Câbles & Accessoires',
      price: 15,
      rating: 3,
      image: '',
      badge: 'Entrée de gamme',
      badgeColor: 'bg-blue-500',
    },
    {
      id: 101,
      name: 'Câble HDMI 2m',
      category: 'Câbles & Accessoires',
      price: 7,
      rating: 3,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
    {
      id: 102,
      name: 'Tournevis Set PC',
      category: 'Câbles & Accessoires',
      price: 12,
      rating: 4,
      image: '',
      badge: 'Budget',
      badgeColor: 'bg-green-500',
    },
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'Tous' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return a.name.localeCompare(b.name);
    }
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              Tous nos Produits
            </span>
          </h1>
          <p className="text-xl text-blue-200 opacity-80 max-w-2xl mx-auto">
            Découvrez notre gamme complète de composants gaming haute performance
          </p>
        </div>

        {/* Filters Section */}
        <div className={`apple-premium rounded-2xl p-6 mb-12 transition-all duration-1000 delay-300 liquid-bubble ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Search Bar */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-full glass-input text-white placeholder-blue-200 focus:outline-none focus:border-[#4F9EFF] focus:shadow-lg focus:shadow-blue-500/20 transition-all interactive liquid-bubble"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-200 w-5 h-5" />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 interactive liquid-effect liquid-bubble apple-micro-interaction ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white shadow-lg shadow-blue-500/30'
                    : 'apple-premium text-white hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            {/* Price Range */}
            <div className="flex items-center space-x-4">
              <span className="text-white font-medium">Prix:</span>
              <input
                type="range"
                min="0"
                max="3000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-32"
              />
              <span className="text-blue-200">0€ - {priceRange[1]}€</span>
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-4">
              <span className="text-white font-medium">Trier par:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 glass-input rounded-full text-white focus:outline-none focus:border-[#4F9EFF] interactive liquid-bubble"
              >
                <option value="name">Nom</option>
                <option value="price-low">Prix croissant</option>
                <option value="price-high">Prix décroissant</option>
                <option value="rating">Note</option>
              </select>
            </div>

            {/* View Mode */}
            <div className="flex apple-premium rounded-full p-1 liquid-bubble">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-all interactive liquid-effect liquid-bubble apple-micro-interaction ${
                  viewMode === 'grid' 
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white' 
                    : 'text-blue-200 hover:text-white'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-all interactive liquid-effect liquid-bubble apple-micro-interaction ${
                  viewMode === 'list' 
                    ? 'bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white' 
                    : 'text-blue-200 hover:text-white'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-8 transition-all duration-1000 delay-500 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        } ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {sortedProducts.map((product, index) => (
            <div
              key={product.id}
              className="transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} onNavigate={onNavigate} />
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 apple-premium rounded-full flex items-center justify-center mx-auto mb-6 liquid-bubble">
              <Search className="w-10 h-10 text-blue-200 opacity-60" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Aucun produit trouvé</h3>
            <p className="text-blue-200 opacity-80">
              Essayez de modifier vos critères de recherche
            </p>
          </div>
        )}
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-gradient-to-l from-[#4F9EFF] to-[#0061D8] rounded-full opacity-10 blur-3xl"></div>
    </div>
  );
};

export default ProductsPage;