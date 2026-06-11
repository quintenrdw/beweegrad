import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "5 Eenvoudige Oefeningen voor Meer Energie op Kantoor",
      excerpt: "Ontdek hoe je met simpele bewegingen je energieniveau kunt verhogen tijdens lange werkdagen. Deze oefeningen kun je doen zonder te zweten.",
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Beweeg Rad Team",
      date: "15 januari 2024",
      category: "Beweging",
      readTime: "3 min"
    },
    {
      id: 2,
      title: "De Wetenschap Achter Zitgedrag: Waarom Bewegen Zo Belangrijk Is",
      excerpt: "Onderzoek toont aan dat langdurig zitten ernstige gevolgen heeft voor je gezondheid. Leer waarom regelmatige beweegpauzes essentieel zijn.",
      image: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Dr. Sarah van der Berg",
      date: "8 januari 2024",
      category: "Gezondheid",
      readTime: "5 min"
    },
    {
      id: 3,
      title: "Een Vitale Werkplek Creëren: Tips voor HR-Professionals",
      excerpt: "Hoe kun je als organisatie een cultuur van vitaliteit stimuleren? Praktische tips voor het implementeren van beweeginitiatieven op de werkvloer.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      author: "Mark Jansen",
      date: "2 januari 2024",
      category: "Leefstijl",
      readTime: "4 min"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Beweeg Rad{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-lime-500 bg-clip-text text-transparent">
              Blog
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ontdek de nieuwste inzichten over beweging, gezondheid en vitaliteit op de werkvloer. 
            Praktische tips voor een gezondere werkdag.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <button className="group/btn flex items-center text-cyan-600 font-semibold hover:text-cyan-700 transition-colors">
                  Lees meer
                  <ArrowRight 
                    size={16} 
                    className="ml-2 group-hover/btn:translate-x-1 transition-transform" 
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Wil je meer tips voor een vitale werkdag?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Schrijf je in voor onze nieuwsbrief en ontvang wekelijks praktische tips, 
              nieuwe oefeningen en de laatste inzichten over vitaliteit op de werkvloer.
            </p>
            <button className="bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Schrijf je in voor de nieuwsbrief
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;