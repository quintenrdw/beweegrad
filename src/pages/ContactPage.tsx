import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Beweeg Rad - Bericht van ${formData.name}`);
    const body = encodeURIComponent(
      `Naam: ${formData.name}\n` +
      `E-mail: ${formData.email}\n` +
      `Bedrijf: ${formData.company || 'Niet opgegeven'}\n\n` +
      `Bericht:\n${formData.message}`
    );
    
    const mailtoLink = `mailto:beweegrad@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Start je{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
                Vitale Werkdag
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Klaar om zitgedrag te doorbreken? Neem contact op voor meer informatie of om direct te bestellen.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Stuur ons een bericht</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Naam *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors"
                      placeholder="Je volledige naam"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors"
                      placeholder="je@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrijf
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors"
                    placeholder="Je bedrijfsnaam (optioneel)"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Bericht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Vertel ons over je interesse in het Beweeg Rad..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center"
                >
                  Verstuur Bericht
                  <Send className="ml-2" size={20} />
                </button>
              </form>
            </div>

            {/* Contact Info & CTA */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div className="bg-gradient-to-br from-cyan-50 to-lime-50 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Informatie</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center">
                      <Mail className="text-white" size={20} />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">E-mail</div>
                      <div className="text-gray-600">beweegrad@gmail.com</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center">
                      <Phone className="text-white" size={20} />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Telefoon</div>
                      <div className="text-gray-600">+31 6 11 22 34 04</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center">
                      <MapPin className="text-white" size={20} />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Locatie</div>
                      <div className="text-gray-600">Groningen, Nederland</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Order CTA */}
              <div className="bg-gradient-to-r from-cyan-500 to-lime-500 rounded-3xl p-8 text-white text-center">
                <h2 className="text-2xl font-bold mb-4">Klaar om te beginnen?</h2>
                <p className="text-lg opacity-90 mb-6">
                  Bestel direct je Beweeg Rad en ontvang wekelijks nieuwe oefenkaarten.
                </p>
                <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                  Bestel nu - €29,99
                </button>
                <p className="text-sm opacity-75 mt-4">
                  Inclusief fysiek rad & 3 oefenkaarten
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ContactPage;