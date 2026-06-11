import React from 'react';
import { Target, Heart, Repeat } from 'lucide-react';

const Mission = () => {
  return (
    <section id="over-ons" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Onze{' '}
                <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
                  Missie
                </span>
              </h2>
              <div className="text-xl text-gray-600 leading-relaxed space-y-4">
                <p>
                  <strong>Beweeg Rad maakt werkend Nederland vitaler</strong> door zitgedrag op een 
                  eenvoudige en speelse manier te doorbreken.
                </p>
                <p>
                  Met een fysiek rad op het bureau stimuleren we korte beweegmomenten die 
                  laagdrempelig en effectief zijn - weg van het bureau.
                </p>
                <p>
                  Wij geloven dat echte gedragsverandering begint bij <strong>eenvoud, plezier en herhaling</strong>. 
                  Zo wordt elke draai aan het rad een stap richting een gezondere werkdag.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <Target className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Eenvoud</h3>
                  <p className="text-gray-600">Geen ingewikkelde systemen, gewoon draaien en bewegen.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Plezier</h3>
                  <p className="text-gray-600">Beweging moet leuk zijn, niet als een verplichting voelen.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <Repeat className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Herhaling</h3>
                  <p className="text-gray-600">Kleine, consistente acties leiden tot grote veranderingen.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-cyan-50 to-lime-50 rounded-3xl p-12">
              <div className="text-center space-y-8">
                <img 
                  src="/Logo (vierkant & transparant) - Beweeg Rad.png" 
                  alt="Beweeg Rad Missie" 
                  className="w-32 h-32 mx-auto object-contain"
                />
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900">Voor Werkend Nederland</h3>
                  <p className="text-gray-600">
                    Miljoenen mensen zitten dagelijks uren achter hun bureau. 
                    Wij maken het makkelijk om dat te doorbreken.
                  </p>
                </div>

                {/* Impact Numbers */}
                <div className="grid grid-cols-2 gap-6 pt-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
                      5M+
                    </div>
                    <div className="text-sm text-gray-600">Kantoorwerkers in NL</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-lime-500 to-cyan-500 bg-clip-text text-transparent">
                      100%
                    </div>
                    <div className="text-sm text-gray-600">Kunnen profiteren</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;