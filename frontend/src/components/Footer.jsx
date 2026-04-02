import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

const Footer = () => {
  const services = [
    'Fuse Board Upgrades',
    'Kitchen & Bathroom Electrics',
    'Rewires',
    'Outside Sockets',
    'Security Lighting',
    'Fault Finding',
  ];

  const accreditations = [
    { name: 'NAPIT', description: 'Approved Contractor' },
    { name: 'TrustMark', description: 'Government Endorsed' },
    { name: 'FSB', description: 'Member' },
  ];

  return (
    <footer className="relative">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none transform -translate-y-full">
        <svg
          className="relative block w-full h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            className="fill-white"
          />
        </svg>
      </div>

      {/* Main Footer */}
      <div className="bg-primary pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-bold text-xl text-primary">
                  AJB
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">A J Boyle Electrical</h3>
                  <p className="text-white/70 text-xs italic">All electrical work undertaken</p>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                A small, family run electrical business serving Grantham and surrounding areas with friendly, professional and reliable service.
              </p>
              <div className="flex gap-3">
                {accreditations.map((acc, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg text-center"
                  >
                    <span className="text-white font-bold text-xs block">{acc.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-white text-lg mb-6">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index} className="flex items-center gap-2 text-white/80 text-sm">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-white text-lg mb-6">Contact Us</h4>
              <div className="space-y-4">
                <a
                  href="tel:07872911027"
                  className="flex items-start gap-3 text-white/80 hover:text-white transition-colors group"
                >
                  <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">07872 911 027</span>
                    <span className="text-sm">Call for free estimate</span>
                  </div>
                </a>
                <a
                  href="mailto:anthony@ajboyleelectrical.co.uk"
                  className="flex items-start gap-3 text-white/80 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm">anthony@ajboyleelectrical.co.uk</span>
                  </div>
                </a>
                <div className="flex items-start gap-3 text-white/80">
                  <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-semibold text-white block">A J Boyle Electrical</span>
                    4 Carnoustie Close<br />
                    Grantham, Lincs<br />
                    NG31 9FF
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div>
              <h4 className="font-bold text-white text-lg mb-6">Service Areas</h4>
              <p className="text-white/80 text-sm mb-4">
                We provide electrical services throughout:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Grantham', 'Sleaford', 'Stamford', 'Bourne', 'Lincoln', 'Newark', 'Bingham', 'Melton Mowbray', 'Oakham'].map((area, index) => (
                  <span
                    key={index}
                    className="bg-white/10 text-white/90 text-xs px-3 py-1.5 rounded-full"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm">
                © {new Date().getFullYear()} A J Boyle Electrical. All rights reserved.
              </p>
              <nav className="flex items-center gap-6">
                {['Home', 'About Us', 'Our Services', 'Get In Touch'].map((item, index) => (
                  <Link
                    key={index}
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/ /g, '-').replace('our-', '').replace('get-in-', '')}`}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
