import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Star, Zap, Shield, CheckCircle, Cpu, HardDrive, MemoryStick, Monitor, Thermometer, Wifi, Headphones } from 'lucide-react';

interface ConfigDetail {
  id: string;
  name: string;
  category: 'entree' | 'milieu' | 'haute';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  longDescription: string;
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
  specifications: {
    cpu: {
      cores: string;
      threads: string;
      baseClock: string;
      boostClock: string;
      cache: string;
    };
    gpu: {
      memory: string;
      memoryType: string;
      baseClock: string;
      boostClock: string;
      cudaCores?: string;
    };
    ram: {
      capacity: string;
      speed: string;
      type: string;
      latency: string;
    };
    storage: {
      capacity: string;
      type: string;
      readSpeed: string;
      writeSpeed: string;
    };
  };
  badge?: string;
  badgeColor?: string;
  gallery: string[];
}

const ConfigDetailPage: React.FC = () => {
  const [config, setConfig] = useState<ConfigDetail | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Simuler le chargement de la configuration basée sur l'URL
    // En réalité, vous récupéreriez cela depuis l'URL ou un état global
    loadConfig();
  }, []);

  const loadConfig = () => {
    // Simulation - en réalité, vous récupéreriez l'ID depuis l'URL
    const configId = 'gaming-starter'; // À remplacer par l'ID de l'URL
    
    const configs: ConfigDetail[] = [
      {
        id: 'gaming-starter',
        name: 'Gaming Starter Pro',
        category: 'entree',
        price: 899,
        originalPrice: 1099,
        image: '/images/config-starter.jpg',
        description: 'Configuration parfaite pour débuter dans le gaming avec des performances solides en 1080p.',
        longDescription: 'La Gaming Starter Pro est notre configuration d\'entrée de gamme parfaite pour les nouveaux joueurs. Conçue avec des composants soigneusement sélectionnés, elle offre d\'excellentes performances en 1080p tout en restant abordable. Cette configuration est idéale pour les étudiants, les joueurs occasionnels ou ceux qui souhaitent découvrir le gaming PC sans se ruiner.',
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
          'Évolutivité garantie',
          'Refroidissement optimisé',
          'Câblage soigné',
          'Test de stabilité 24h'
        ],
        benchmarks: {
          fps1080p: '60-120 FPS',
          fps1440p: '45-80 FPS',
          fps4k: '25-45 FPS'
        },
        specifications: {
          cpu: {
            cores: '6 cœurs',
            threads: '12 threads',
            baseClock: '3.9 GHz',
            boostClock: '4.4 GHz',
            cache: '19 MB'
          },
          gpu: {
            memory: '8 GB GDDR6',
            memoryType: 'GDDR6',
            baseClock: '1830 MHz',
            boostClock: '2460 MHz',
            cudaCores: '3072'
          },
          ram: {
            capacity: '16 GB',
            speed: '3200 MHz',
            type: 'DDR4',
            latency: 'CL16'
          },
          storage: {
            capacity: '500 GB',
            type: 'NVMe SSD',
            readSpeed: '3500 MB/s',
            writeSpeed: '3000 MB/s'
          }
        },
        badge: 'Meilleur rapport qualité/prix',
        badgeColor: 'bg-green-500',
        gallery: ['/images/config-starter-1.jpg', '/images/config-starter-2.jpg', '/images/config-starter-3.jpg']
      },
      {
        id: 'gaming-performance',
        name: 'Gaming Performance Elite',
        category: 'milieu',
        price: 1599,
        originalPrice: 1899,
        image: '/images/config-performance.jpg',
        description: 'Configuration haut de gamme pour les joueurs exigeants. Performances exceptionnelles en 1440p.',
        longDescription: 'La Gaming Performance Elite représente le parfait équilibre entre performance et prix. Conçue pour les joueurs exigeants qui souhaitent des performances exceptionnelles en 1440p, cette configuration intègre les dernières technologies pour une expérience gaming immersive. Parfaite pour le streaming professionnel et le montage vidéo.',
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
          'Overclocking sécurisé',
          'Refroidissement liquide',
          'RGB personnalisable',
          'Test de stress complet'
        ],
        benchmarks: {
          fps1080p: '120-200 FPS',
          fps1440p: '80-140 FPS',
          fps4k: '45-80 FPS'
        },
        specifications: {
          cpu: {
            cores: '8 cœurs P + 12 cœurs E',
            threads: '28 threads',
            baseClock: '3.4 GHz',
            boostClock: '5.6 GHz',
            cache: '33 MB'
          },
          gpu: {
            memory: '12 GB GDDR6X',
            memoryType: 'GDDR6X',
            baseClock: '1980 MHz',
            boostClock: '2475 MHz',
            cudaCores: '7168'
          },
          ram: {
            capacity: '32 GB',
            speed: '5600 MHz',
            type: 'DDR5',
            latency: 'CL36'
          },
          storage: {
            capacity: '1 TB',
            type: 'NVMe Gen4 SSD',
            readSpeed: '7000 MB/s',
            writeSpeed: '6500 MB/s'
          }
        },
        badge: 'Configuration recommandée',
        badgeColor: 'bg-blue-500',
        gallery: ['/images/config-performance-1.jpg', '/images/config-performance-2.jpg', '/images/config-performance-3.jpg']
      },
      {
        id: 'gaming-ultimate',
        name: 'Gaming Ultimate Beast',
        category: 'haute',
        price: 2999,
        originalPrice: 3599,
        image: '/images/config-ultimate.jpg',
        description: 'Configuration ultime pour les passionnés de gaming et créateurs de contenu. Performances maximales en 4K.',
        longDescription: 'La Gaming Ultimate Beast est notre configuration flagship, conçue pour les passionnés de gaming et les créateurs de contenu professionnels. Avec des composants haut de gamme et des performances exceptionnelles en 4K, cette machine est capable de gérer les jeux les plus exigeants et les tâches créatives les plus intensives.',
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
          'Overclocking extrême',
          'Refroidissement liquide 360mm',
          'Éclairage RGB complet',
          'Test de stabilité 48h'
        ],
        benchmarks: {
          fps1080p: '200-300+ FPS',
          fps1440p: '140-200+ FPS',
          fps4k: '80-120+ FPS'
        },
        specifications: {
          cpu: {
            cores: '16 cœurs',
            threads: '32 threads',
            baseClock: '4.2 GHz',
            boostClock: '5.7 GHz',
            cache: '144 MB (3D V-Cache)'
          },
          gpu: {
            memory: '24 GB GDDR6X',
            memoryType: 'GDDR6X',
            baseClock: '2230 MHz',
            boostClock: '2520 MHz',
            cudaCores: '16384'
          },
          ram: {
            capacity: '64 GB',
            speed: '6000 MHz',
            type: 'DDR5',
            latency: 'CL30'
          },
          storage: {
            capacity: '2 TB SSD + 4 TB HDD',
            type: 'NVMe Gen4 SSD + HDD',
            readSpeed: '7000 MB/s',
            writeSpeed: '6500 MB/s'
          }
        },
        badge: 'Configuration ultime',
        badgeColor: 'bg-purple-500',
        gallery: ['/images/config-ultimate-1.jpg', '/images/config-ultimate-2.jpg', '/images/config-ultimate-3.jpg']
      }
    ];

    const foundConfig = configs.find(c => c.id === configId);
    setConfig(foundConfig || configs[0]);
  };

  if (!config) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'entree': return 'from-green-500 to-emerald-600';
      case 'milieu': return 'from-blue-500 to-cyan-600';
      case 'haute': return 'from-purple-500 to-pink-600';
      default: return 'from-gray-500 to-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Retour
            </button>
          </div>

          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
            <div className="flex items-center gap-4 mb-4">
              {config.badge && (
                <div className={`px-3 py-1 rounded-full text-sm font-medium text-white ${config.badgeColor}`}>
                  {config.badge}
                </div>
              )}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {config.name}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl">
              {config.longDescription}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Galerie d'images */}
          <div className="space-y-4">
            <div className="relative h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Monitor className="w-32 h-32 text-cyan-400/50" />
              </div>
              {config.originalPrice && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded text-sm font-medium">
                  -{Math.round((1 - config.price / config.originalPrice) * 100)}%
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              {config.gallery.map((image, index) => (
                <div
                  key={index}
                  className="h-20 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedImage(index)}
                >
                  <div className="h-full flex items-center justify-center">
                    <Monitor className="w-8 h-8 text-cyan-400/50" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Informations produit */}
          <div className="space-y-8">
            {/* Prix */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl font-bold text-white">{config.price}€</span>
                {config.originalPrice && (
                  <span className="text-2xl text-gray-400 line-through">{config.originalPrice}€</span>
                )}
              </div>
              
              <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group">
                <ShoppingCart className="w-5 h-5" />
                <span>Acheter cette configuration</span>
              </button>
            </div>

            {/* Performances */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                Performances
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Gaming:</span>
                  <span className="text-cyan-400 font-medium">{config.performance.gaming}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Productivité:</span>
                  <span className="text-green-400 font-medium">{config.performance.productivity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Streaming:</span>
                  <span className="text-purple-400 font-medium">{config.performance.streaming}</span>
                </div>
              </div>
            </div>

            {/* Benchmarks */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Benchmarks Gaming</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-400 mb-1">1080p</div>
                  <div className="text-lg font-bold text-white">{config.benchmarks.fps1080p}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-400 mb-1">1440p</div>
                  <div className="text-lg font-bold text-white">{config.benchmarks.fps1440p}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-400 mb-1">4K</div>
                  <div className="text-lg font-bold text-white">{config.benchmarks.fps4k}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Spécifications détaillées */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8">Spécifications détaillées</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* CPU */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="w-6 h-6 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">Processeur</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Modèle:</span>
                  <span className="text-white">{config.components.cpu}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Cœurs:</span>
                  <span className="text-white">{config.specifications.cpu.cores}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Threads:</span>
                  <span className="text-white">{config.specifications.cpu.threads}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Fréquence:</span>
                  <span className="text-white">{config.specifications.cpu.baseClock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Boost:</span>
                  <span className="text-white">{config.specifications.cpu.boostClock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Cache:</span>
                  <span className="text-white">{config.specifications.cpu.cache}</span>
                </div>
              </div>
            </div>

            {/* GPU */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Monitor className="w-6 h-6 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Carte Graphique</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Modèle:</span>
                  <span className="text-white">{config.components.gpu}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Mémoire:</span>
                  <span className="text-white">{config.specifications.gpu.memory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{config.specifications.gpu.memoryType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Base:</span>
                  <span className="text-white">{config.specifications.gpu.baseClock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Boost:</span>
                  <span className="text-white">{config.specifications.gpu.boostClock}</span>
                </div>
                {config.specifications.gpu.cudaCores && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">CUDA:</span>
                    <span className="text-white">{config.specifications.gpu.cudaCores}</span>
                  </div>
                )}
              </div>
            </div>

            {/* RAM */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <MemoryStick className="w-6 h-6 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Mémoire</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Capacité:</span>
                  <span className="text-white">{config.specifications.ram.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Vitesse:</span>
                  <span className="text-white">{config.specifications.ram.speed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{config.specifications.ram.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Latence:</span>
                  <span className="text-white">{config.specifications.ram.latency}</span>
                </div>
              </div>
            </div>

            {/* Stockage */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <HardDrive className="w-6 h-6 text-orange-400" />
                <h3 className="text-lg font-semibold text-white">Stockage</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Capacité:</span>
                  <span className="text-white">{config.specifications.storage.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{config.specifications.storage.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Lecture:</span>
                  <span className="text-white">{config.specifications.storage.readSpeed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Écriture:</span>
                  <span className="text-white">{config.specifications.storage.writeSpeed}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Composants complets */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8">Configuration complète</h2>
          
          <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Processeur:</span>
                  <span className="text-white font-medium">{config.components.cpu}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Carte Graphique:</span>
                  <span className="text-white font-medium">{config.components.gpu}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Mémoire RAM:</span>
                  <span className="text-white font-medium">{config.components.ram}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Stockage:</span>
                  <span className="text-white font-medium">{config.components.storage}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Carte Mère:</span>
                  <span className="text-white font-medium">{config.components.motherboard}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Alimentation:</span>
                  <span className="text-white font-medium">{config.components.psu}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Refroidissement:</span>
                  <span className="text-white font-medium">{config.components.cooling}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Boîtier:</span>
                  <span className="text-white font-medium">{config.components.case}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fonctionnalités */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8">Fonctionnalités incluses</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-white text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Garantie et support */}
        <div className="mt-16 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Garantie 3 ans</h3>
              <p className="text-gray-300">
                Garantie constructeur complète sur tous les composants
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Support Premium</h3>
              <p className="text-gray-300">
                Support technique dédié et assistance personnalisée
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Test de stabilité</h3>
              <p className="text-gray-300">
                Chaque PC est testé 24h minimum avant expédition
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigDetailPage;
