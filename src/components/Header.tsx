import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    
    setIsMenuOpen(false); // Close mobile menu if open
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/Logo (vierkant & transparant) - Beweeg Rad.png" 
                alt="Beweeg Rad" 
                className="h-10 w-10"
              />
              <span className="ml-3 text-xl font-bold text-gray-900">Beweeg Rad</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="text-gray-700 hover:text-black transition-colors duration-300"
            >
              Home
            </a>
            <a 
              href="#product" 
              onClick={(e) => handleNavClick(e, 'product')}
              className="text-gray-700 hover:text-black transition-colors duration-300"
            >
              Product
            </a>
            <a 
              href="#voordelen" 
              onClick={(e) => handleNavClick(e, 'voordelen')}
              className="text-gray-700 hover:text-black transition-colors duration-300"
            >
              Voordelen
            </a>
            <a 
              href="#over-ons" 
              onClick={(e) => handleNavClick(e, 'over-ons')}
              className="text-gray-700 hover:text-black transition-colors duration-300"
            >
              Over ons
            </a>
            <a 
              href="#blog" 
              onClick={(e) => handleNavClick(e, 'blog')}
              className="text-gray-700 hover:text-black transition-colors duration-300"
            >
              Blog
            </a>
            <Link 
              to="/contact"
              className="text-gray-700 hover:text-black transition-colors duration-300"
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Bestel Nu
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-black"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a 
                href="#home" 
                onClick={(e) => handleNavClick(e, 'home')}
                className="block px-3 py-2 text-gray-700 hover:text-black transition-colors duration-300"
              >
                Home
              </a>
              <a 
                href="#product" 
                onClick={(e) => handleNavClick(e, 'product')}
                className="block px-3 py-2 text-gray-700 hover:text-black transition-colors duration-300"
              >
                Product
              </a>
              <a 
                href="#voordelen" 
                onClick={(e) => handleNavClick(e, 'voordelen')}
                className="block px-3 py-2 text-gray-700 hover:text-black transition-colors duration-300"
              >
                Voordelen
              </a>
              <a 
                href="#over-ons" 
                onClick={(e) => handleNavClick(e, 'over-ons')}
                className="block px-3 py-2 text-gray-700 hover:text-black transition-colors duration-300"
              >
                Over ons
              </a>
              <a 
                href="#blog" 
                onClick={(e) => handleNavClick(e, 'blog')}
                className="block px-3 py-2 text-gray-700 hover:text-black transition-colors duration-300"
              >
                Blog
              </a>
              <Link 
                to="/contact"
                className="block px-3 py-2 text-gray-700 hover:text-black transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <button className="w-full mt-4 bg-gradient-to-r from-cyan-400 to-lime-400 text-white px-6 py-2 rounded-full font-semibold">
                Bestel Nu
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;