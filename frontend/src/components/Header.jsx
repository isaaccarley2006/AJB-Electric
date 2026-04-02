import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Phone, Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Our Services' },
    { path: '/contact', label: 'Get In Touch' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl transition-all duration-300 ${
                isScrolled ? 'bg-primary text-white' : 'bg-white text-primary'
              }`}>
                AJB
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-bold text-lg leading-tight transition-colors duration-300 ${
                isScrolled ? 'text-foreground' : 'text-white'
              }`}>
                A J Boyle Electrical
              </h1>
              <p className={`text-xs italic transition-colors duration-300 ${
                isScrolled ? 'text-muted-foreground' : 'text-white/80'
              }`}>
                All electrical work undertaken
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-all duration-200 relative py-2 ${
                  isActive(link.path)
                    ? isScrolled
                      ? 'text-primary'
                      : 'text-white'
                    : isScrolled
                    ? 'text-foreground hover:text-primary'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                    isScrolled ? 'bg-primary' : 'bg-white'
                  }`} />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:07872911027"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-200 ${
                isScrolled ? 'text-foreground' : 'text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>07872 911 027</span>
            </a>
            <Button
              variant={isScrolled ? 'default' : 'hero'}
              size="sm"
              asChild
            >
              <Link to="/contact">Free Estimate</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/10'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-white/10 animate-fade-in">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? isScrolled
                        ? 'bg-primary/10 text-primary'
                        : 'bg-white/10 text-white'
                      : isScrolled
                      ? 'text-foreground hover:bg-muted'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:07872911027"
                className={`px-4 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 ${
                  isScrolled ? 'text-primary' : 'text-secondary'
                }`}
              >
                <Phone className="w-4 h-4" />
                07872 911 027
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
