import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, Zap, Shield, CheckCircle, Cpu, HardDrive, MemoryStick, Monitor } from 'lucide-react';

interface Config {
  id: string;
  name: string;
  category: 'entree' | 'milieu' | 'haute';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  performance: {
    gaming: string;
    productivity: string;
    streaming: string;
  };
  components: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    motherboard: string;
    psu: string;
    cooling: string;
    case: string;
  };
  features: string[];
  benchmarks: {
    fps1080p: string;
    fps1440p: string;
    fps4k: string;
  };
  badge?: string;
  badgeColor?: string;
}

const ConfigsPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'entree' | 'milieu' | 'haute'>('all');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const configs: Config[] = [
    {
      id: 'gaming-starter',
      name: 'Gaming Starter Pro',
      category: 'entree',
      price: 899,
      originalPrice: 1099,
      image: '/images/config-starter.jpg',
      description: 'Configuration parfaite pour débuter dans le gaming avec des performances solides en 1080p. Idéale pour les joueurs occasionnels et les étudiants.',
      performance: {
        gaming: 'Excellent en 1080p',
        productivity: 'Très bon pour le travail',
        streaming: 'Bon pour le streaming léger'
      },
      components: {
        cpu: 'AMD Ryzen 5 5600G',
        gpu: 'RTX 4060 8GB',
        ram: '16GB DDR4-3200',
        storage: '500GB SSD NVMe',
        motherboard: 'MSI B450M Pro-VDH Max',
        psu: 'Corsair CV550 80+ Bronze',
        cooling: 'Cooler Master Hyper 212 Evo',
        case: 'Cooler Master MasterBox Q300L'
      },
      features: [
        'Gaming 1080p Ultra à 60+ FPS',
        'Streaming Twitch/YouTube',
        'Montage vidéo léger',
        'Travail bureautique',
        'Évolutivité garantie'
      ],
      benchmarks: {
        fps1080p: '60-120 FPS',
        fps1440p: '45-80 FPS',
        fps4k: '25-45 FPS'
      },
      badge: 'Meilleur rapport qualité/prix',
      badgeColor: 'bg-green-500'
    },
    {
      id: 'gaming-performance',
      name: 'Gaming Performance Elite',
      category: 'milieu',
      price: 1599,
      originalPrice: 1899,
      image: '/images/config-performance.jpg',
      description: 'Configuration haut de gamme pour les joueurs exigeants. Performances exceptionnelles en 1440p et streaming professionnel.',
      performance: {
        gaming: 'Excellent en 1440p',
        productivity: 'Parfait pour le travail',
        streaming: 'Excellent pour le streaming'
      },
      components: {
        cpu: 'Intel Core i7-14700K',
        gpu: 'RTX 4070 Super 12GB',
        ram: '32GB DDR5-5600',
        storage: '1TB SSD NVMe Gen4',
        motherboard: 'ASUS ROG Strix B760-F Gaming',
        psu: 'Corsair RM750x 80+ Gold',
        cooling: 'Corsair H100i Elite Capellix',
        case: 'Corsair 4000D Airflow'
      },
      features: [
        'Gaming 1440p Ultra à 100+ FPS',
        'Streaming 4K professionnel',
        'Montage vidéo 4K',
        'Travail créatif intensif',
        'Overclocking sécurisé'
      ],
      benchmarks: {
        fps1080p: '120-200 FPS',
        fps1440p: '80-140 FPS',
        fps4k: '45-80 FPS'
      },
      badge: 'Configuration recommandée',
      badgeColor: 'bg-blue-500'
    },
    {
      id: 'gaming-ultimate',
      name: 'Gaming Ultimate Beast',
      category: 'haute',
      price: 2999,
      originalPrice: 3599,
      image: '/images/config-ultimate.jpg',
      description: 'Configuration ultime pour les passionnés de gaming et créateurs de contenu. Performances maximales en 4K et streaming 8K.',
      performance: {
        gaming: 'Exceptionnel en 4K',
        productivity: 'Ultra pour le travail',
        streaming: 'Parfait pour le streaming 8K'
      },
      components: {
        cpu: 'AMD Ryzen 9 7950X3D',
        gpu: 'RTX 4090 24GB',
        ram: '64GB DDR5-6000',
        storage: '2TB SSD NVMe Gen4 + 4TB HDD',
        motherboard: 'ASUS ROG Crosshair X670E Hero',
        psu: 'Corsair HX1200i 80+ Platinum',
        cooling: 'Corsair H150i Elite Capellix',
        case: 'Lian Li PC-O11 Dynamic XL'
      },
      features: [
        'Gaming 4K Ultra à 120+ FPS',
        'Streaming 8K professionnel',
        'Montage vidéo 8K',
        'IA et Machine Learning',
        'Overclocking extrême'
      ],
      benchmarks: {
        fps1080p: '200-300+ FPS',
        fps1440p: '140-200+ FPS',
        fps4k: '80-120+ FPS'
      },
      badge: 'Configuration ultime',
      badgeColor: 'bg-purple-500'
    }
  ];

  const filteredConfigs = selectedCategory === 'all' 
    ? configs 
    : configs.filter(config => config.category === selectedCategory);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'entree': return 'Entrée de gamme';
      case 'milieu': return 'Milieu de gamme';
      case 'haute': return 'Haute gamme';
      default: return 'Toutes';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'entree': return 'from-green-500 to-emerald-600';
      case 'milieu': return 'from-blue-500 to-cyan-600';
      case 'haute': return 'from-purple-500 to-pink-600';
      default: return 'from-gray-500 to-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/2 to-blue-500/2"></div>
        <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 pt-32 pb-12">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Configurations
              </span>
              <br />
              <span className="text-white">Gaming</span>
            </h1>
            <p className="text-xl text-gray-300 mb-2 max-w-3xl mx-auto">
              Découvrez nos configurations optimisées par nos experts. 
              Des PC gaming prêts à l'emploi, testés et validés pour des performances maximales.
            </p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 pt-4 pb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { key: 'all', label: 'Toutes les configs' },
            { key: 'entree', label: 'Entrée de gamme' },
            { key: 'milieu', label: 'Milieu de gamme' },
            { key: 'haute', label: 'Haute gamme' }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedCategory(filter.key as any)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === filter.key
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-white/10 backdrop-blur-sm text-gray-300 hover:bg-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Configurations Grid */}
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {filteredConfigs.map((config, index) => (
            <div
              key={config.id}
              className={`group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden transition-all duration-700 hover:scale-102 hover:shadow-2xl hover:shadow-cyan-500/10 ${
                isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Badge */}
              {config.badge && (
                <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-medium text-white ${config.badgeColor}`}>
                  {config.badge}
                </div>
              )}

              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Monitor className="w-24 h-24 text-cyan-400/50" />
                </div>
                {config.originalPrice && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                    -{Math.round((1 - config.price / config.originalPrice) * 100)}%
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{config.name}</h3>
                  <p className="text-gray-300 text-sm">{config.description}</p>
                </div>

                {/* Prix */}
                <div className="mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-white">{config.price}€</span>
                    {config.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">{config.originalPrice}€</span>
                    )}
                  </div>
                </div>

                {/* Performances */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Performances
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">Gaming:</span>
                      <span className="text-cyan-400">{config.performance.gaming}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">Productivité:</span>
                      <span className="text-green-400">{config.performance.productivity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">Streaming:</span>
                      <span className="text-purple-400">{config.performance.streaming}</span>
                    </div>
                  </div>
                </div>

                {/* Benchmarks */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Benchmarks Gaming</h4>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-xs text-gray-400">1080p</div>
                      <div className="text-sm font-medium text-white">{config.benchmarks.fps1080p}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-xs text-gray-400">1440p</div>
                      <div className="text-sm font-medium text-white">{config.benchmarks.fps1440p}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-xs text-gray-400">4K</div>
                      <div className="text-sm font-medium text-white">{config.benchmarks.fps4k}</div>
                    </div>
                  </div>
                </div>

                {/* Composants principaux */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-400" />
                    Composants
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">CPU:</span>
                      <span className="text-white">{config.components.cpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">GPU:</span>
                      <span className="text-white">{config.components.gpu}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">RAM:</span>
                      <span className="text-white">{config.components.ram}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Stockage:</span>
                      <span className="text-white">{config.components.storage}</span>
                    </div>
                  </div>
                </div>

                {/* Bouton d'achat */}
                <button
                  onClick={() => window.location.href = `/config/${config.id}`}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>Voir la configuration</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section Avantages */}
      <div className="bg-gradient-to-r from-cyan-500/2 to-blue-500/2 py-20">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Pourquoi choisir nos configurations ?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Nos équipes d'experts ont sélectionné et optimisé chaque composant pour des performances maximales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Testées & Validées</h3>
              <p className="text-gray-300">
                Chaque configuration est testée en conditions réelles et validée par nos experts.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Optimisées</h3>
              <p className="text-gray-300">
                BIOS optimisé, overclocking sécurisé et configuration système parfaite.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Garantie</h3>
              <p className="text-gray-300">
                3 ans de garantie constructeur + support technique premium inclus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigsPage;
