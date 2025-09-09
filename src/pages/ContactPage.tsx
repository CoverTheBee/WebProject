import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Headphones } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              Contactez-nous
            </span>
          </h1>
          <p className="text-xl text-blue-200 opacity-80 max-w-2xl mx-auto">
            Notre équipe d'experts est là pour vous accompagner dans vos projets gaming
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {/* Contact Cards */}
            <div className="apple-premium rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 liquid-effect liquid-bubble apple-shine">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-xl">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Email</h3>
                  <p className="text-blue-200 opacity-80">contact@esearis-gaming.fr</p>
                  <p className="text-sm text-blue-200 opacity-60">Réponse sous 24h</p>
                </div>
              </div>
            </div>

            <div className="apple-premium rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 liquid-effect liquid-bubble apple-shine">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-xl">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Téléphone</h3>
                  <p className="text-blue-200 opacity-80">+33 1 23 45 67 89</p>
                  <p className="text-sm text-blue-200 opacity-60">Lun-Ven 9h-18h</p>
                </div>
              </div>
            </div>

            <div className="apple-premium rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 liquid-effect liquid-bubble apple-shine">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-xl">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Adresse</h3>
                  <p className="text-blue-200 opacity-80">123 Rue du Gaming</p>
                  <p className="text-blue-200 opacity-80">75001 Paris, France</p>
                </div>
              </div>
            </div>

            {/* Support Options */}
            <div className="apple-premium rounded-2xl p-6 liquid-bubble animate-apple-glow">
              <h3 className="text-xl font-bold text-white mb-4">Support Client</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-5 h-5 text-[#4F9EFF]" />
                  <span className="text-blue-200">Chat en direct disponible</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Headphones className="w-5 h-5 text-[#4F9EFF]" />
                  <span className="text-blue-200">Support technique spécialisé</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-[#4F9EFF]" />
                  <span className="text-blue-200">Réponse garantie sous 24h</span>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-xl font-bold text-white mb-4">Horaires d'ouverture</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-blue-200">Lundi - Vendredi</span>
                  <span className="text-white">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Samedi</span>
                  <span className="text-white">10h00 - 17h00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Dimanche</span>
                  <span className="text-red-400">Fermé</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="apple-premium rounded-2xl p-8 liquid-bubble">
              <h2 className="text-2xl font-bold text-white mb-6">Envoyez-nous un message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-medium mb-2">Nom complet</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl glass-input text-white placeholder-blue-200 focus:outline-none focus:border-[#4F9EFF] focus:shadow-lg focus:shadow-blue-500/20 transition-all interactive liquid-bubble"
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl glass-input text-white placeholder-blue-200 focus:outline-none focus:border-[#4F9EFF] focus:shadow-lg focus:shadow-blue-500/20 transition-all interactive liquid-bubble"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Sujet</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white focus:outline-none focus:border-[#4F9EFF] focus:shadow-lg focus:shadow-blue-500/20 transition-all interactive"
                    required
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="info">Demande d'information</option>
                    <option value="support">Support technique</option>
                    <option value="order">Commande et livraison</option>
                    <option value="warranty">Garantie et SAV</option>
                    <option value="partnership">Partenariat</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:border-[#4F9EFF] focus:shadow-lg focus:shadow-blue-500/20 transition-all interactive resize-none"
                    placeholder="Décrivez votre demande en détail..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 apple-premium text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 interactive flex items-center justify-center space-x-2 liquid-effect liquid-bubble apple-micro-interaction"
                >
                  <Send className="w-5 h-5" />
                  <span>Envoyer le message</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className={`mt-20 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-3xl font-bold text-white text-center mb-12">Questions Fréquentes</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-lg font-semibold text-white mb-3">Quels sont vos délais de livraison ?</h3>
              <p className="text-blue-200 opacity-80">
                Nous livrons sous 24-48h en France métropolitaine pour les produits en stock.
              </p>
            </div>
            
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-lg font-semibold text-white mb-3">Proposez-vous un service de montage ?</h3>
              <p className="text-blue-200 opacity-80">
                Oui, nous proposons un service de montage et configuration sur site ou en atelier.
              </p>
            </div>
            
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-lg font-semibold text-white mb-3">Quelle est votre politique de retour ?</h3>
              <p className="text-blue-200 opacity-80">
                Retour gratuit sous 30 jours pour tous les produits non utilisés dans leur emballage d'origine.
              </p>
            </div>
            
            <div className="apple-premium rounded-2xl p-6 liquid-bubble">
              <h3 className="text-lg font-semibold text-white mb-3">Offrez-vous une garantie étendue ?</h3>
              <p className="text-blue-200 opacity-80">
                Nous proposons des extensions de garantie jusqu'à 5 ans sur certains produits.
              </p>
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

export default ContactPage;