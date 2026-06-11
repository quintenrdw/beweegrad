import React from 'react';
import { RotateCcw, Calendar, Target, Zap } from 'lucide-react';

const Product = () => {
  return (
    <section id="product" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Hoe werkt het{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
              Beweeg Rad?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Een eenvoudig systeem dat echte gedragsverandering stimuleert door eenvoud, plezier en herhaling.
          </p>
        </div>

        {/* Product Components */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Product Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-cyan-50 to-lime-50 rounded-3xl p-12 text-center">
              <img 
                src="/3D ontwerp (transparant) - Beweeg Rad.png" 
                alt="Beweeg Rad Product" 
                className="w-56 h-56 mx-auto object-contain mb-8"
              />
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">Het Complete Pakket</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <RotateCcw className="text-cyan-500 mb-2" size={24} />
                    <div className="font-semibold">Rad met Timer</div>
                    <div className="text-gray-600">30, 45 of 60 minuten</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <Calendar className="text-lime-500 mb-2" size={24} />
                    <div className="font-semibold">Oefenkaarten</div>
                    <div className="text-gray-600">Met QR-codes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Het Complete Systeem</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <RotateCcw className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Het Beweeg Rad met Timer</h4>
                    <p className="text-gray-600">Een fysiek rad met instelbare timer (30, 45 of 60 min) en nummers 1-10. Het oranje pijltje wijst je oefening aan.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Oefenkaarten met QR-codes</h4>
                    <p className="text-gray-600">Elke week 10 genummerde oefeningen met instructies en QR-codes naar instructievideo's voor juiste techniek.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Blessurepreventie</h4>
                    <p className="text-gray-600">Instructievideo's via QR-codes zorgen voor juiste uitvoering en voorkomen blessures.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-gradient-to-r from-cyan-50 to-lime-50 rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Zo werkt het systeem</h3>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Stel Timer In</h4>
              <p className="text-gray-600 text-sm">Kies 30, 45 of 60 minuten focustijd op het rad.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Focus & Werk</h4>
              <p className="text-gray-600 text-sm">Werk geconcentreerd tot de timer op 0 staat.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Draai & Beweeg</h4>
              <p className="text-gray-600 text-sm">Draai het rad - het oranje pijltje wijst je oefening aan.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Voer Uit</h4>
              <p className="text-gray-600 text-sm">Volg de instructie en QR-code voor de juiste techniek.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;