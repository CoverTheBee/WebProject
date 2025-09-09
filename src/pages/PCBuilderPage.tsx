import React, { useState, useEffect } from 'react';
import { ArrowRight, ShoppingCart, RotateCcw, CheckCircle, ChevronDown } from 'lucide-react';

interface PCComponent {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  badgeColor?: string;
}

interface PCBuilderPageProps {
  onAddToCart?: (product: any) => void;
}

const PCBuilderPage: React.FC<PCBuilderPageProps> = ({ onAddToCart }) => {
  const [selectedComponents, setSelectedComponents] = useState<{[key: string]: PCComponent}>({});
  const [isVisible, setIsVisible] = useState(false);

  // Composants disponibles par catégorie avec miniatures
  const componentsByCategory = {
    'processeur': [
      { id: 1, name: 'Intel Core i9-14900K', category: 'Processeur', price: 649, image: '/images/cpu-intel.jpg', badge: 'Best Seller', badgeColor: 'bg-green-500' },
      { id: 2, name: 'AMD Ryzen 9 7950X', category: 'Processeur', price: 599, image: '/images/cpu-amd.jpg', badge: 'Gaming', badgeColor: 'bg-purple-500' },
      { id: 3, name: 'Intel Core i7-14700K', category: 'Processeur', price: 449, image: '/images/cpu-intel.jpg' },
      { id: 4, name: 'AMD Ryzen 7 7800X3D', category: 'Processeur', price: 399, image: '/images/cpu-amd.jpg', badge: 'Gaming', badgeColor: 'bg-purple-500' },
      { id: 60, name: 'Intel Core i3-12100F', category: 'Processeur', price: 89, image: '/images/cpu-intel.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 61, name: 'AMD Ryzen 5 5600G', category: 'Processeur', price: 119, image: '/images/cpu-amd.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 62, name: 'Intel Core i3-10100F', category: 'Processeur', price: 69, image: '/images/cpu-intel.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 63, name: 'AMD Ryzen 3 3200G', category: 'Processeur', price: 79, image: '/images/cpu-amd.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 64, name: 'Intel Pentium Gold G6400', category: 'Processeur', price: 49, image: '/images/cpu-intel.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
    'carte-graphique': [
      { id: 5, name: 'RTX 4090 Gaming X Trio', category: 'Carte Graphique', price: 1899, image: '/images/gpu-rtx4090.jpg', badge: 'Nouveauté' },
      { id: 6, name: 'RTX 4080 Super Gaming', category: 'Carte Graphique', price: 1199, image: '/images/gpu-rtx4080.jpg' },
      { id: 7, name: 'RTX 4070 Ti Super', category: 'Carte Graphique', price: 899, image: '/images/gpu-rtx4070.jpg', badge: 'Promotion', badgeColor: 'bg-red-500' },
      { id: 8, name: 'RX 7900 XTX', category: 'Carte Graphique', price: 1099, image: '/images/gpu-rx7900.jpg' },
      { id: 55, name: 'GTX 1660 Super Gaming', category: 'Carte Graphique', price: 199, image: '/images/gpu-gtx1660.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 56, name: 'RX 6600 XT', category: 'Carte Graphique', price: 179, image: '/images/gpu-rx6600.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 57, name: 'GTX 1650 Gaming', category: 'Carte Graphique', price: 149, image: '/images/gpu-gtx1650.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 58, name: 'RX 6500 XT', category: 'Carte Graphique', price: 129, image: '/images/gpu-rx6500.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 59, name: 'GTX 1050 Ti', category: 'Carte Graphique', price: 99, image: '/images/gpu-gtx1050.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
    'memoire': [
      { id: 9, name: 'Corsair Dominator 32GB DDR5-6000', category: 'Mémoire', price: 399, image: '/images/ram-corsair.jpg' },
      { id: 10, name: 'G.Skill Trident Z5 32GB DDR5-5600', category: 'Mémoire', price: 299, image: '/images/ram-gskill.jpg' },
      { id: 11, name: 'Corsair Vengeance 16GB DDR5-4800', category: 'Mémoire', price: 149, image: '/images/ram-corsair.jpg' },
      { id: 12, name: 'G.Skill Ripjaws 64GB DDR5-6000', category: 'Mémoire', price: 599, image: '/images/ram-gskill.jpg', badge: 'Pro', badgeColor: 'bg-blue-500' },
      { id: 65, name: 'Corsair Vengeance LPX 8GB DDR4-3200', category: 'Mémoire', price: 39, image: '/images/ram-corsair.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 66, name: 'G.Skill Aegis 8GB DDR4-3000', category: 'Mémoire', price: 35, image: '/images/ram-gskill.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 67, name: 'Crucial Ballistix 16GB DDR4-3200', category: 'Mémoire', price: 69, image: '/images/ram-crucial.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 68, name: 'Kingston Fury Beast 8GB DDR4-2666', category: 'Mémoire', price: 29, image: '/images/ram-kingston.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
    'stockage': [
      { id: 13, name: 'Samsung 990 Pro 2TB SSD', category: 'Stockage', price: 299, image: '/images/ssd-samsung.jpg', badge: 'Promotion', badgeColor: 'bg-red-500' },
      { id: 14, name: 'WD Black SN850X 1TB SSD', category: 'Stockage', price: 199, image: '/images/ssd-wd.jpg' },
      { id: 15, name: 'Crucial P5 Plus 2TB SSD', category: 'Stockage', price: 249, image: '/images/ssd-crucial.jpg' },
      { id: 16, name: 'Seagate FireCuda 4TB HDD', category: 'Stockage', price: 149, image: '/images/hdd-seagate.jpg' },
      { id: 69, name: 'Kingston A400 240GB SSD', category: 'Stockage', price: 29, image: '/images/ssd-kingston.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 70, name: 'Crucial BX500 480GB SSD', category: 'Stockage', price: 49, image: '/images/ssd-crucial.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 71, name: 'WD Blue 1TB HDD', category: 'Stockage', price: 39, image: '/images/hdd-wd.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 72, name: 'Seagate BarraCuda 500GB HDD', category: 'Stockage', price: 25, image: '/images/hdd-seagate.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
      { id: 73, name: 'SanDisk SSD Plus 120GB', category: 'Stockage', price: 19, image: '/images/ssd-sandisk.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
    'carte-mere': [
      { id: 17, name: 'ASUS ROG Strix Z790-E Gaming', category: 'Carte Mère', price: 399, image: '/images/motherboard-asus.jpg', badge: 'Gaming', badgeColor: 'bg-purple-500' },
      { id: 18, name: 'MSI MPG X670E Carbon', category: 'Carte Mère', price: 349, image: '/images/motherboard-msi.jpg' },
      { id: 19, name: 'Gigabyte B650 Aorus Elite', category: 'Carte Mère', price: 199, image: '/images/motherboard-gigabyte.jpg' },
      { id: 20, name: 'ASRock B760M Pro RS', category: 'Carte Mère', price: 129, image: '/images/motherboard-asrock.jpg' },
      { id: 74, name: 'MSI B450M Pro-VDH Max', category: 'Carte Mère', price: 69, image: '/images/motherboard-msi.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 75, name: 'Gigabyte B460M DS3H', category: 'Carte Mère', price: 79, image: '/images/motherboard-gigabyte.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 76, name: 'ASRock A320M-HDV', category: 'Carte Mère', price: 49, image: '/images/motherboard-asrock.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 77, name: 'MSI H310M Pro-VD', category: 'Carte Mère', price: 59, image: '/images/motherboard-msi.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 78, name: 'ASRock H110M-DGS', category: 'Carte Mère', price: 39, image: '/images/motherboard-asrock.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
    'alimentation': [
      { id: 21, name: 'Corsair RM850x 80+ Gold', category: 'Alimentation', price: 149, image: '/images/psu-corsair.jpg' },
      { id: 22, name: 'Seasonic Focus GX-1000 80+ Gold', category: 'Alimentation', price: 199, image: '/images/psu-seasonic.jpg' },
      { id: 23, name: 'EVGA SuperNOVA 750W 80+ Gold', category: 'Alimentation', price: 129, image: '/images/psu-evga.jpg' },
      { id: 24, name: 'Corsair HX1200i 80+ Platinum', category: 'Alimentation', price: 299, image: '/images/psu-corsair.jpg', badge: 'Premium', badgeColor: 'bg-yellow-500' },
      { id: 79, name: 'Corsair CV450 80+ Bronze', category: 'Alimentation', price: 49, image: '/images/psu-corsair.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 80, name: 'EVGA 500W 80+ White', category: 'Alimentation', price: 39, image: '/images/psu-evga.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 81, name: 'Cooler Master Elite V3 400W', category: 'Alimentation', price: 29, image: '/images/psu-cm.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 82, name: 'Thermaltake Smart 500W', category: 'Alimentation', price: 35, image: '/images/psu-thermaltake.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 83, name: 'Antec VP450P 450W', category: 'Alimentation', price: 25, image: '/images/psu-antec.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
    'refroidissement': [
      { id: 25, name: 'Corsair H150i Elite Capellix', category: 'Refroidissement', price: 199, image: '/images/cooler-corsair.jpg' },
      { id: 26, name: 'NZXT Kraken Z73', category: 'Refroidissement', price: 249, image: '/images/cooler-nzxt.jpg' },
      { id: 27, name: 'Noctua NH-D15', category: 'Refroidissement', price: 99, image: '/images/cooler-noctua.jpg', badge: 'Silencieux', badgeColor: 'bg-gray-500' },
      { id: 28, name: 'Cooler Master Hyper 212', category: 'Refroidissement', price: 49, image: '/images/cooler-cm.jpg' },
      { id: 84, name: 'Cooler Master Hyper 212 Evo', category: 'Refroidissement', price: 29, image: '/images/cooler-cm.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 85, name: 'Arctic Freezer 7 X', category: 'Refroidissement', price: 19, image: '/images/cooler-arctic.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 86, name: 'Deepcool GAMMAXX 400', category: 'Refroidissement', price: 24, image: '/images/cooler-deepcool.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 87, name: 'Stock Intel/AMD', category: 'Refroidissement', price: 0, image: '/images/cooler-stock.jpg', badge: 'Inclus', badgeColor: 'bg-gray-500' },
    ],
    'boitier': [
      { id: 29, name: 'Fractal Design Define 7', category: 'Boîtier', price: 199, image: '/images/case-fractal.jpg' },
      { id: 30, name: 'Corsair 4000D Airflow', category: 'Boîtier', price: 99, image: '/images/case-corsair.jpg' },
      { id: 31, name: 'Lian Li PC-O11 Dynamic', category: 'Boîtier', price: 149, image: '/images/case-lianli.jpg', badge: 'Showcase', badgeColor: 'bg-cyan-500' },
      { id: 32, name: 'NZXT H7 Flow', category: 'Boîtier', price: 129, image: '/images/case-nzxt.jpg' },
      { id: 88, name: 'Cooler Master MasterBox Q300L', category: 'Boîtier', price: 49, image: '/images/case-cm.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 89, name: 'Fractal Design Core 1000', category: 'Boîtier', price: 39, image: '/images/case-fractal.jpg', badge: 'Budget', badgeColor: 'bg-green-500' },
      { id: 90, name: 'Antec VSK3000E', category: 'Boîtier', price: 29, image: '/images/case-antec.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 91, name: 'Cooler Master Elite 130', category: 'Boîtier', price: 35, image: '/images/case-cm.jpg', badge: 'Entrée de gamme', badgeColor: 'bg-blue-500' },
      { id: 92, name: 'Rosewill FBM-X1', category: 'Boîtier', price: 19, image: '/images/case-rosewill.jpg', badge: 'Ultra Budget', badgeColor: 'bg-gray-500' },
    ],
  };

  const totalPrice = Object.values(selectedComponents).reduce((sum, component) => sum + component.price, 0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleComponentSelect = (category: string, component: PCComponent) => {
    setSelectedComponents(prev => ({
      ...prev,
      [category]: component
    }));
  };

  const resetBuilder = () => {
    setSelectedComponents({});
  };

  const handlePurchase = () => {
    // Fonctionnalité d'achat à implémenter plus tard
    console.log('Achat de la configuration:', selectedComponents);
  };

  const categories = [
    { key: 'processeur', label: 'Processeur', icon: '🖥️' },
    { key: 'carte-graphique', label: 'Carte Graphique', icon: '🎮' },
    { key: 'memoire', label: 'Mémoire RAM', icon: '💾' },
    { key: 'stockage', label: 'Stockage', icon: '💿' },
    { key: 'carte-mere', label: 'Carte Mère', icon: '🔌' },
    { key: 'alimentation', label: 'Alimentation', icon: '⚡' },
    { key: 'refroidissement', label: 'Refroidissement', icon: '❄️' },
    { key: 'boitier', label: 'Boîtier', icon: '📦' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Effets de fond */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-600/10 to-purple-600/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-tl from-cyan-500/8 to-blue-500/6 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tl from-purple-500/6 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              PC Builder
            </span>
          </h1>
          <p className="text-xl text-blue-200 opacity-80 max-w-3xl mx-auto">
            Construisez votre PC gaming parfait en sélectionnant chaque composant. 
            Choisissez vos composants dans les menus déroulants ci-dessous.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Zone de sélection des composants */}
          <div className="lg:col-span-2">
            <div className={`apple-premium rounded-2xl p-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h2 className="text-2xl font-semibold text-white mb-8 text-center">
                Sélectionnez vos composants
              </h2>
              
              {/* Grille des composants */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((category) => (
                  <div key={category.key} className="space-y-3">
                    <label className="block text-white font-medium text-lg">
                      <span className="mr-2">{category.icon}</span>
                      {category.label}
                    </label>
                    
                    <div className="relative">
                      <select
                        value={selectedComponents[category.key]?.id || ''}
                        onChange={(e) => {
                          const componentId = parseInt(e.target.value);
                          const component = componentsByCategory[category.key as keyof typeof componentsByCategory]?.find(c => c.id === componentId);
                          if (component) {
                            handleComponentSelect(category.key, component);
                          }
                        }}
                        className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-white appearance-none cursor-pointer hover:bg-white/15 transition-all duration-300"
                      >
                        <option value="" className="bg-slate-800 text-white">
                          Sélectionner un {category.label.toLowerCase()}
                        </option>
                        {componentsByCategory[category.key as keyof typeof componentsByCategory]?.map((component) => (
                          <option key={component.id} value={component.id} className="bg-slate-800 text-white">
                            {component.name} - {component.price}€
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white pointer-events-none" />
                    </div>

                    {/* Aperçu du composant sélectionné */}
                    {selectedComponents[category.key] && (
                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <img 
                              src={selectedComponents[category.key].image} 
                              alt={selectedComponents[category.key].name}
                              className="w-12 h-12 object-cover rounded"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                                target.nextElementSibling?.classList.remove('hidden');
                              }}
                            />
                            <div className="hidden text-2xl">{category.icon}</div>
                          </div>
                          <div className="flex-1">
                            <div className="text-white font-medium text-sm mb-1">
                              {selectedComponents[category.key].name}
                            </div>
                            <div className="text-blue-400 font-semibold">
                              {selectedComponents[category.key].price}€
                            </div>
                            {selectedComponents[category.key].badge && (
                              <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${selectedComponents[category.key].badgeColor || 'bg-blue-500'} text-white`}>
                                {selectedComponents[category.key].badge}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Panneau latéral */}
          <div className="space-y-6">
            {/* Résumé de la configuration */}
            <div className={`apple-premium rounded-2xl p-6 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-xl font-semibold text-white mb-4">Votre Configuration</h3>
              
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {Object.entries(selectedComponents).map(([category, component]) => (
                  <div key={category} className="flex justify-between items-center bg-white/5 rounded-lg p-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-sm">{categories.find(c => c.key === category)?.icon}</span>
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium">{component.name}</div>
                        <div className="text-slate-400 text-xs">{component.category}</div>
                      </div>
                    </div>
                    <div className="text-blue-400 font-semibold">{component.price}€</div>
                  </div>
                ))}
                
                {Object.keys(selectedComponents).length === 0 && (
                  <div className="text-center py-8 text-slate-400">
                    <div className="text-4xl mb-2">🖥️</div>
                    <div className="text-sm">Aucun composant sélectionné</div>
                  </div>
                )}
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-blue-400">{totalPrice}€</span>
                </div>
                
                <div className="space-y-3">
                  <button
                    onClick={handlePurchase}
                    disabled={Object.keys(selectedComponents).length === 0}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Acheter cette configuration</span>
                  </button>
                  
                  <button
                    onClick={resetBuilder}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Recommencer</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Statistiques de la configuration */}
            <div className={`apple-premium rounded-2xl p-6 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-lg font-semibold text-white mb-4">Statistiques</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Composants sélectionnés</span>
                  <span className="text-white font-medium">{Object.keys(selectedComponents).length}/8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Configuration complète</span>
                  <span className={`font-medium ${Object.keys(selectedComponents).length === 8 ? 'text-green-400' : 'text-yellow-400'}`}>
                    {Object.keys(selectedComponents).length === 8 ? 'Oui' : 'Non'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Gamme de prix</span>
                  <span className="text-white font-medium">
                    {totalPrice === 0 ? 'Non définie' : 
                     totalPrice < 1000 ? 'Entrée de gamme' :
                     totalPrice < 2000 ? 'Milieu de gamme' : 'Haut de gamme'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PCBuilderPage;
