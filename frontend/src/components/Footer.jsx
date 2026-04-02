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
    <footer>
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
                {['/NAPIT.png', '/TrustMark.png', '/FSB.png'].map((src, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center w-14 h-9"
                  >
                    <img src={src} alt={accreditations[index].name} className="max-h-full max-w-full object-contain" />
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
