import React, { useState, useEffect, useRef } from 'react';
import { Download, Gamepad2, Monitor, Zap, Shield, Star, ChevronRight, Cpu, Wifi, ArrowDown, Sparkles, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Game {
  id: number;
  name: string;
  platform: 'steam' | 'epic' | 'origin' | 'uplay' | 'battlenet' | 'gog';
  platformName: string;
  platformColor: string;
  status: 'optimized' | 'pending' | 'incompatible';
  lastPlayed?: string;
  performance: number;
  fps: number;
}

const XSearisPage: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const gamesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Gestion du scroll avec animations professionnelles
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Animation d'apparition initiale
    const timer = setTimeout(() => setIsVisible(true), 200);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Fonction pour calculer l'opacité et la transformation basée sur le scroll
  const getScrollAnimation = (elementRef: React.RefObject<HTMLElement>, offset = 0) => {
    if (!elementRef.current) return { opacity: 0, transform: 'translateY(30px)' };
    
    const rect = elementRef.current.getBoundingClientRect();
    const elementTop = rect.top;
    const viewportHeight = window.innerHeight;
    
    const startOffset = viewportHeight * 0.8;
    const endOffset = viewportHeight * 0.2;
    
    let progress = 0;
    if (elementTop < startOffset && elementTop > endOffset) {
      progress = (startOffset - elementTop) / (startOffset - endOffset);
    } else if (elementTop <= endOffset) {
      progress = 1;
    }
    
    const easedProgress = progress * progress * (3 - 2 * progress);
    
    return {
      opacity: easedProgress,
      transform: `translateY(${(1 - easedProgress) * 30}px)`
    };
  };

  // Données de jeux professionnelles
  const games: Game[] = [
    {
      id: 1,
      name: "Cyberpunk 2077",
      platform: "steam",
      platformName: "Steam",
      platformColor: "bg-blue-600",
      status: "optimized",
      lastPlayed: "Il y a 2 heures",
      performance: 95,
      fps: 120
    },
    {
      id: 2,
      name: "The Witcher 3: Wild Hunt",
      platform: "steam",
      platformName: "Steam",
      platformColor: "bg-blue-600",
      status: "optimized",
      lastPlayed: "Il y a 1 jour",
      performance: 98,
      fps: 144
    },
    {
      id: 3,
      name: "Assassin's Creed Valhalla",
      platform: "uplay",
      platformName: "Ubisoft Connect",
      platformColor: "bg-blue-500",
      status: "optimized",
      lastPlayed: "Il y a 3 jours",
      performance: 92,
      fps: 100
    },
    {
      id: 4,
      name: "Fortnite",
      platform: "epic",
      platformName: "Epic Games",
      platformColor: "bg-gray-800",
      status: "optimized",
      lastPlayed: "Il y a 5 heures",
      performance: 99,
      fps: 240
    },
    {
      id: 5,
      name: "Call of Duty: Warzone",
      platform: "battlenet",
      platformName: "Battle.net",
      platformColor: "bg-blue-700",
      status: "pending",
      lastPlayed: "Il y a 1 semaine",
      performance: 85,
      fps: 90
    },
    {
      id: 6,
      name: "The Elder Scrolls V: Skyrim",
      platform: "steam",
      platformName: "Steam",
      platformColor: "bg-blue-600",
      status: "optimized",
      lastPlayed: "Il y a 2 jours",
      performance: 97,
      fps: 165
    }
  ];

  const platforms = [
    { id: 'all', name: 'Toutes les plateformes', icon: Gamepad2 },
    { id: 'steam', name: 'Steam', icon: Monitor, color: 'bg-blue-600' },
    { id: 'epic', name: 'Epic Games', icon: Monitor, color: 'bg-gray-800' },
    { id: 'origin', name: 'EA App', icon: Monitor, color: 'bg-red-600' },
    { id: 'uplay', name: 'Ubisoft Connect', icon: Monitor, color: 'bg-blue-500' },
    { id: 'battlenet', name: 'Battle.net', icon: Monitor, color: 'bg-blue-700' },
    { id: 'gog', name: 'GOG Galaxy', icon: Monitor, color: 'bg-purple-600' }
  ];

  const filteredGames = selectedPlatform === 'all' 
    ? games 
    : games.filter(game => game.platform === selectedPlatform);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimized': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'pending': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'incompatible': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'optimized': return 'Optimisé';
      case 'pending': return 'En cours';
      case 'incompatible': return 'Incompatible';
      default: return 'Inconnu';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'optimized': return CheckCircle;
      case 'pending': return Clock;
      case 'incompatible': return AlertCircle;
      default: return AlertCircle;
    }
  };

  const handleDownload = () => {
    window.open('https://download.x-searis.com/installer.exe', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Hero Section - Design professionnel */}
      <div ref={heroRef} className="pt-32 pb-16 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div 
              className="text-center"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              {/* Badge professionnel */}
              <div className="inline-flex items-center space-x-3 apple-premium px-6 py-3 rounded-lg mb-12 animate-apple-float apple-shine liquid-bubble">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-slate-300 font-medium text-sm tracking-wide uppercase">X-Searis Gaming Optimizer</span>
              </div>
              
              {/* Titre principal - Typographie moderne */}
              <h1 className="text-6xl md:text-8xl font-light mb-8 text-white tracking-tight">
                <span className="font-extralight">Optimisez</span>
                <br />
                <span className="font-medium bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  Vos Jeux
                </span>
              </h1>
              
              {/* Description professionnelle */}
              <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
                Solution d'optimisation gaming de nouvelle génération. 
                Performance maximale, stabilité garantie, expérience utilisateur exceptionnelle.
              </p>

              {/* CTA Principal */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
                <button
                  onClick={handleDownload}
                  className="group relative apple-premium text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 flex items-center space-x-3 liquid-effect liquid-bubble apple-micro-interaction"
                >
                  <Download className="w-5 h-5" />
                  <span>Télécharger X-Searis</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <div className="flex items-center space-x-6 text-sm text-slate-500">
                  <div className="flex items-center space-x-2 apple-premium px-3 py-2 rounded-lg liquid-bubble apple-micro-interaction">
                    <Shield className="w-4 h-4" />
                    <span>Sécurisé</span>
                  </div>
                  <div className="flex items-center space-x-2 apple-premium px-3 py-2 rounded-lg liquid-bubble apple-micro-interaction">
                    <Star className="w-4 h-4" />
                    <span>Gratuit</span>
                  </div>
                </div>
              </div>

              {/* Stats professionnelles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-4xl font-light text-white mb-2">+47%</div>
                  <div className="text-slate-400 text-sm uppercase tracking-wide">Performance</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-light text-white mb-2">500+</div>
                  <div className="text-slate-400 text-sm uppercase tracking-wide">Jeux Supportés</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-light text-white mb-2">50K+</div>
                  <div className="text-slate-400 text-sm uppercase tracking-wide">Utilisateurs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section - Design épuré */}
      <div ref={featuresRef} className="py-16 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div 
              className="text-center mb-12"
              style={getScrollAnimation(featuresRef)}
            >
              <h2 className="text-4xl font-light text-white mb-6">
                Fonctionnalités Avancées
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Technologie de pointe pour une optimisation gaming sans compromis
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Optimisation Automatique",
                  description: "Algorithmes avancés d'analyse et d'optimisation en temps réel pour chaque jeu et configuration matérielle."
                },
                {
                  icon: Monitor,
                  title: "Monitoring Précis",
                  description: "Surveillance continue des performances, température, utilisation CPU/GPU avec métriques détaillées."
                },
                {
                  icon: Shield,
                  title: "Sécurité Intégrée",
                  description: "Protection antivirus native, chiffrement des données et conformité aux standards de sécurité."
                }
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index} 
                    className="apple-premium rounded-xl p-8 transition-all duration-500 group liquid-effect liquid-bubble apple-shine"
                    style={{
                      ...getScrollAnimation(featuresRef),
                      transitionDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="w-12 h-12 bg-slate-700/50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-slate-600/50 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-slate-300" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Games Library Section - Design professionnel */}
      <div ref={gamesRef} className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div 
              className="text-center mb-12"
              style={getScrollAnimation(gamesRef)}
            >
              <h2 className="text-4xl font-light text-white mb-6">
                Bibliothèque de Jeux
              </h2>
              <p className="text-slate-400 text-lg">
                Gestion centralisée de tous vos jeux avec métriques de performance
              </p>
            </div>

            {/* Platform Filter - Design moderne */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {platforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium liquid-effect liquid-bubble apple-micro-interaction ${
                      selectedPlatform === platform.id
                        ? 'bg-white text-slate-900'
                        : 'apple-premium text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{platform.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Games Grid - Design professionnel */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game, index) => {
                const StatusIcon = getStatusIcon(game.status);
                return (
                <div
                  key={game.id}
                  className="apple-premium rounded-xl p-6 transition-all duration-500 group liquid-effect liquid-bubble apple-shine"
                  style={{
                    ...getScrollAnimation(gamesRef),
                    transitionDelay: `${index * 50}ms`
                  }}
                >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-8 h-8 ${game.platformColor} rounded-lg flex items-center justify-center`}>
                        <span className="text-white text-xs font-medium">
                          {game.platformName.charAt(0)}
                        </span>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(game.status)}`}>
                        <StatusIcon className="w-3 h-3" />
                        <span>{getStatusText(game.status)}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-medium text-white mb-2 group-hover:text-slate-200 transition-colors">
                      {game.name}
                    </h3>
                    
                    <p className="text-sm text-slate-400 mb-4">
                      {game.platformName}
                    </p>
                    
                    {/* Métriques de performance */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Performance</div>
                        <div className="text-lg font-medium text-white">{game.performance}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">FPS Moyen</div>
                        <div className="text-lg font-medium text-white">{game.fps}</div>
                      </div>
                    </div>
                    
                    {game.lastPlayed && (
                      <p className="text-xs text-slate-500">
                        Dernière partie: {game.lastPlayed}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {filteredGames.length === 0 && (
              <div className="text-center py-16">
                <Gamepad2 className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-xl text-slate-400">Aucun jeu trouvé pour cette plateforme</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CTA Final - Design professionnel */}
      <div ref={ctaRef} className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div 
              className="apple-premium rounded-2xl p-12 animate-apple-glow apple-shine liquid-bubble"
              style={getScrollAnimation(ctaRef)}
            >
              <h2 className="text-4xl font-light text-white mb-6">
                Prêt à Optimiser Vos Jeux ?
              </h2>
              
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                Rejoignez des milliers de gamers qui ont transformé leur expérience gaming
              </p>
              
              <button
                onClick={handleDownload}
                className="group relative apple-premium text-white px-10 py-4 rounded-lg font-medium text-lg transition-all duration-300 flex items-center space-x-3 mx-auto liquid-effect liquid-bubble apple-micro-interaction"
              >
                <Download className="w-5 h-5" />
                <span>Télécharger Maintenant</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <div className="flex justify-center items-center space-x-8 mt-8 text-sm text-slate-500">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>Sécurisé</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4" />
                  <span>Gratuit</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4" />
                  <span>Installation rapide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default XSearisPage;