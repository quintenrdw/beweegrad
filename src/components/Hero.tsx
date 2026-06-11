import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-cyan-50 via-white to-lime-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Maakt werkend Nederland{' '}
                <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
                  vitaler
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Doorbreek zitgedrag op een eenvoudige en speelse manier. Met ons fysieke rad 
                op je bureau stimuleren we korte beweegmomenten die laagdrempelig en effectief zijn.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center">
                Start je vitale werkdag
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">10</div>
                <div className="text-sm text-gray-600">Oefeningen per week</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">2min</div>
                <div className="text-sm text-gray-600">Per oefening</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Weg van je bureau</div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="aspect-square bg-gradient-to-br from-cyan-100 to-lime-100 rounded-2xl flex items-center justify-center">
                <img 
                  src="/Oefenkaart - Beweeg Rad.png" 
                  alt="Beweeg Rad Oefenkaart" 
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold text-gray-900">Oefenkaart</h3>
                <p className="text-gray-600 mt-2">Wekelijks 10 oefeningen met instructies</p>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-200 to-lime-200 rounded-3xl transform -rotate-6 opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-lime-200 to-cyan-200 rounded-3xl transform rotate-12 opacity-10"></div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;