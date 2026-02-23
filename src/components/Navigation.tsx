import { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-amber-700" />
            <span className="text-xl font-bold text-gray-900">Artisan Brew</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-amber-700 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-amber-700 transition">About</button>
            <button onClick={() => scrollToSection('menu')} className="text-gray-700 hover:text-amber-700 transition">Menu</button>
            <button onClick={() => scrollToSection('location')} className="text-gray-700 hover:text-amber-700 transition">Location</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-amber-700 transition">Contact</button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-700 rounded transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-700 rounded transition">About</button>
            <button onClick={() => scrollToSection('menu')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-700 rounded transition">Menu</button>
            <button onClick={() => scrollToSection('location')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-700 rounded transition">Location</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-700 rounded transition">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );
}
