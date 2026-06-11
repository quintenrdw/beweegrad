import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    // If not on home page, navigate to home first
    if (!isHomePage) {
      window.location.href = `/#${targetId}`;
      return;
    }
    
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerHeight = 64; // Height of sticky header
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img 
                src="/Logo (vierkant & transparant) - Beweeg Rad.png" 
                alt="Beweeg Rad" 
                className="h-10 w-10"
              />
              <span className="ml-3 text-xl font-bold">Beweeg Rad</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Maakt werkend Nederland vitaler door zitgedrag op een eenvoudige en speelse manier te doorbreken.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigatie</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleNavClick(e, 'home')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#product" 
                  onClick={(e) => handleNavClick(e, 'product')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Product
                </a>
              </li>
              <li>
                <a 
                  href="#voordelen" 
                  onClick={(e) => handleNavClick(e, 'voordelen')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Voordelen
                </a>
              </li>
              <li>
                <a 
                  href="#over-ons" 
                  onClick={(e) => handleNavClick(e, 'over-ons')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Over ons
                </a>
              </li>
              <li>
                <a 
                  href="#blog" 
                  onClick={(e) => handleNavClick(e, 'blog')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Blog
                </a>
              </li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Product Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Beweeg Rad</li>
              <li>Oefenkaarten</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gray-400" />
                <span className="text-gray-400">beweegrad@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gray-400" />
                <span className="text-gray-400">+31 6 11 22 34 04</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-gray-400" />
                <span className="text-gray-400">Groningen, Nederland</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Beweeg Rad. Alle rechten voorbehouden.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacybeleid</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Algemene Voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;