import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, CreditCard, Shield, Truck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative glass-footer pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold text-white">ESG</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">E-Searis Gaming</h3>
                <p className="text-sm text-blue-200 opacity-80">L'art de proposer la victoire</p>
              </div>
            </div>
            <p className="text-blue-200 opacity-80 leading-relaxed">
              Votre partenaire de confiance pour tous vos besoins en matériel gaming haute performance. 
              Excellence, innovation et service client exceptionnel depuis 2020.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a href="#" className="p-3 apple-premium rounded-full hover:bg-white/20 transition-all duration-500 ease-out interactive group liquid-effect liquid-bubble apple-micro-interaction">
                <Facebook className="w-5 h-5 text-white group-hover:text-blue-300" />
              </a>
              <a href="#" className="p-3 apple-premium rounded-full hover:bg-white/20 transition-all duration-500 ease-out interactive group liquid-effect liquid-bubble apple-micro-interaction">
                <Twitter className="w-5 h-5 text-white group-hover:text-blue-300" />
              </a>
              <a href="#" className="p-3 apple-premium rounded-full hover:bg-white/20 transition-all duration-500 ease-out interactive group liquid-effect liquid-bubble apple-micro-interaction">
                <Instagram className="w-5 h-5 text-white group-hover:text-blue-300" />
              </a>
              <a href="#" className="p-3 apple-premium rounded-full hover:bg-white/20 transition-all duration-500 ease-out interactive group liquid-effect liquid-bubble apple-micro-interaction">
                <Youtube className="w-5 h-5 text-white group-hover:text-blue-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Accueil</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Catalogue</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Promotions</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Nouveautés</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Blog</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Support</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Service Client</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">FAQ</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Livraison</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Retours</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Garantie</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Contact</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors interactive">Mon Compte</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 apple-premium rounded-lg liquid-bubble apple-micro-interaction">
                  <Mail className="w-4 h-4 text-[#4F9EFF]" />
                </div>
                <div>
                  <p className="text-white text-sm">Email</p>
                  <p className="text-blue-200 text-sm">contact@esearis-gaming.fr</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 apple-premium rounded-lg liquid-bubble apple-micro-interaction">
                  <Phone className="w-4 h-4 text-[#4F9EFF]" />
                </div>
                <div>
                  <p className="text-white text-sm">Téléphone</p>
                  <p className="text-blue-200 text-sm">+33 1 23 45 67 89</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 apple-premium rounded-lg liquid-bubble apple-micro-interaction">
                  <MapPin className="w-4 h-4 text-[#4F9EFF]" />
                </div>
                <div>
                  <p className="text-white text-sm">Adresse</p>
                  <p className="text-blue-200 text-sm">123 Rue du Gaming, 75001 Paris</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center items-center gap-8 py-8 border-t border-white/10 mb-8">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-green-400" />
            <span className="text-blue-200 text-sm">Paiement Sécurisé</span>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="w-6 h-6 text-blue-400" />
            <span className="text-blue-200 text-sm">Livraison Rapide</span>
          </div>
          <div className="flex items-center space-x-2">
            <CreditCard className="w-6 h-6 text-purple-400" />
            <span className="text-blue-200 text-sm">Paiement en 3x</span>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-blue-200 opacity-80 text-sm mb-4 md:mb-0">
            © 2024 E-Searis Gaming. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-300 ease-out text-sm interactive">
              Conditions d'utilisation
            </a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-300 ease-out text-sm interactive">
              Politique de confidentialité
            </a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors duration-300 ease-out text-sm interactive">
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-t from-[#0061D8] to-transparent opacity-5 blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-t from-[#4F9EFF] to-transparent opacity-5 blur-3xl"></div>
    </footer>
  );
};

export default Footer;