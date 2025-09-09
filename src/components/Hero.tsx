import React from 'react';
import { ArrowRight, Zap, Award, Truck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 left-16 w-96 h-96 bg-gradient-to-l from-[#4F9EFF] to-[#0061D8] rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Gaming
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] bg-clip-text text-transparent">
                Sans Limites
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 opacity-90 leading-relaxed">
              Découvrez notre collection premium de matériel gaming haute performance. 
              Des composants qui transforment chaque partie en victoire éclatante.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button className="px-8 py-4 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 interactive group flex items-center justify-center space-x-2">
                <span>Explorer la Collection</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 interactive">
                Nos Promotions
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Zap className="w-6 h-6 text-[#4F9EFF]" />
                </div>
                <p className="text-sm text-blue-200">Performance</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Award className="w-6 h-6 text-[#4F9EFF]" />
                </div>
                <p className="text-sm text-blue-200">Qualité</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Truck className="w-6 h-6 text-[#4F9EFF]" />
                </div>
                <p className="text-sm text-blue-200">Livraison</p>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Product */}
          <div className="relative">
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              {/* Product Image Placeholder */}
              <div className="aspect-square bg-gradient-to-br from-[#0061D8]/20 to-[#4F9EFF]/20 rounded-2xl mb-6 flex items-center justify-center border border-white/10">
                <div className="w-32 h-32 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-xl shadow-2xl flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">RTX</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">RTX 4090 Gaming X</h3>
              <p className="text-blue-200 mb-4">Carte graphique ultime pour gaming 4K</p>
              
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-white">1,899€</span>
                <button className="px-6 py-3 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 interactive">
                  Ajouter
                </button>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                Nouveauté
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                -15%
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-8 right-16 w-4 h-4 bg-[#4F9EFF] rounded-full opacity-60 animate-bounce"></div>
            <div className="absolute bottom-16 -left-8 w-6 h-6 bg-[#0061D8] rounded-full opacity-40 animate-bounce" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;