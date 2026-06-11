import React from 'react';
import { Heart, Brain, Zap, Clock, Users, TrendingUp } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Betere Gezondheid",
      description: "Verminder rugpijn, nekklachten en andere zitgerelateerde problemen door regelmatige beweging.",
      color: "from-red-400 to-pink-400"
    },
    {
      icon: Brain,
      title: "Verhoogde Focus",
      description: "Korte beweegmomenten verbeteren je concentratie en productiviteit voor de rest van de dag.",
      color: "from-purple-400 to-indigo-400"
    },
    {
      icon: Zap,
      title: "Meer Energie",
      description: "Voel je direct energieker en alerter na elke beweegpauze van slechts 2 minuten.",
      color: "from-yellow-400 to-orange-400"
    },
    {
      icon: Clock,
      title: "Tijdsefficiënt",
      description: "Slechts 2 minuten per oefening - perfect in te passen tussen vergaderingen en taken.",
      color: "from-cyan-400 to-blue-400"
    },
    {
      icon: TrendingUp,
      title: "Verhoogde Productiviteit",
      description: "Regelmatige beweegpauzes verbeteren je focus en werkprestaties gedurende de dag.",
      color: "from-green-400 to-emerald-400"
    },
    {
      icon: Users,
      title: "Duurzame Gewoonte",
      description: "Bouw stap voor stap een gezonde routine op die je lang volhoudt.",
      color: "from-lime-400 to-green-400"
    }
  ];

  return (
    <section id="voordelen" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Waarom{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
              Beweeg Rad?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ontdek hoe kleine beweegmomenten grote veranderingen kunnen maken in je werkdag en welzijn.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-cyan-500 to-lime-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">De Impact van Zittend Werk</h3>
            <p className="text-xl opacity-90">Waarom beweging tijdens je werkdag zo belangrijk is</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">8+ uur</div>
              <div className="text-lg opacity-90">Gemiddeld zitten per dag</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">60%</div>
              <div className="text-lg opacity-90">Meer rugklachten</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25%</div>
              <div className="text-lg opacity-90">Lagere productiviteit</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2 min</div>
              <div className="text-lg opacity-90">Per oefening</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;