import React, { useState } from 'react';
import { Mail, Target, Heart, Repeat, ArrowRight, CheckCircle } from 'lucide-react';

const AnnouncementPage = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // In een echte implementatie zou je hier de email naar een service sturen
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-lime-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16">
            <div className="flex items-center">
              <img 
                src="/Logo (vierkant & transparant) - Beweeg Rad.png" 
                alt="Beweeg Rad" 
                className="h-10 w-10"
              />
              <span className="ml-3 text-xl font-bold text-gray-900">Beweeg Rad</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-6 py-3 rounded-full text-lg font-semibold">
              Binnenkort beschikbaar
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Maakt werkend Nederland{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
              vitaler
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
            Doorbreek zitgedrag op een eenvoudige en speelse manier. Met ons fysieke rad 
            op je bureau stimuleren we korte beweegmomenten die laagdrempelig en effectief zijn.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm mb-16 mt-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Product Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-50 to-lime-50 rounded-3xl p-12">
                <img 
                  src="/3D ontwerp (transparant) - Beweeg Rad.png" 
                  alt="Beweeg Rad Product" 
                  className="w-full h-auto object-contain transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-200 to-lime-200 rounded-3xl transform -rotate-6 opacity-20 -z-10"></div>
            </div>

            {/* Right - Mission Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Onze{' '}
                  <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
                    Missie
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  <strong>Beweeg Rad maakt werkend Nederland vitaler</strong> door zitgedrag op een 
                  eenvoudige en speelse manier te doorbreken.
                </p>
              </div>

              {/* Core Values */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Eenvoud</h3>
                    <p className="text-gray-600">Geen ingewikkelde systemen, gewoon draaien en bewegen.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Plezier</h3>
                    <p className="text-gray-600">Beweging moet leuk zijn, niet als een verplichting voelen.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Repeat className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Herhaling</h3>
                    <p className="text-gray-600">Kleine, consistente acties leiden tot grote veranderingen.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How it Works Preview */}
        <div className="bg-gradient-to-r from-cyan-50 to-lime-50 rounded-3xl p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Hoe werkt het{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
                Beweeg Rad?
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Een eenvoudig systeem dat echte gedragsverandering stimuleert door eenvoud, plezier en herhaling.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Stel Timer In</h3>
              <p className="text-gray-600 text-sm">Kies je focustijd op het fysieke rad</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Draai & Beweeg</h3>
              <p className="text-gray-600 text-sm">Het rad wijst je oefening aan</p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">Vragen? Neem contact op:</p>
          <div className="flex items-center justify-center space-x-2 text-gray-700">
            <Mail size={20} />
            <a href="mailto:beweegrad@gmail.com" className="hover:text-cyan-600 transition-colors">
              beweegrad@gmail.com
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <img 
              src="/Logo (vierkant & transparant) - Beweeg Rad.png" 
              alt="Beweeg Rad" 
              className="h-8 w-8"
            />
            <span className="ml-3 text-lg font-bold">Beweeg Rad</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 Beweeg Rad. Alle rechten voorbehouden.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AnnouncementPage;