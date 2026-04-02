import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  Phone,
  Zap,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Settings,
  Home,
  Wrench,
  Lightbulb,
  ThermometerSun,
  Lock,
  Plug,
  Gauge,
  Flame,
  Bell,
  Search,
  FileText,
} from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: Settings,
      title: 'Fuse Board / Consumer Unit Upgrades',
      description: 'Modern consumer unit installations to improve safety and bring your home up to current regulations.',
    },
    {
      icon: Home,
      title: 'Kitchen & Bathroom Electrics',
      description: 'Complete electrical solutions for kitchen and bathroom renovations, including extractor fans and lighting.',
    },
    {
      icon: Wrench,
      title: 'Rewires',
      description: 'Full and partial house rewiring with minimal disruption, bringing older properties up to modern standards.',
    },
    {
      icon: Home,
      title: 'Extensions & New Builds',
      description: 'Complete electrical installations for house extensions, conservatories and new build properties.',
    },
    {
      icon: Plug,
      title: 'Outside Sockets',
      description: 'Weatherproof outdoor socket installation for gardens, garages and outbuildings.',
    },
    {
      icon: Lightbulb,
      title: 'Garden & Ornamental Lighting',
      description: 'Beautiful garden lighting design and installation to enhance your outdoor spaces.',
    },
    {
      icon: Gauge,
      title: 'Appliance Installation',
      description: 'Professional installation of cookers, hobs, ovens, showers and other electrical appliances.',
    },
    {
      icon: ThermometerSun,
      title: 'Underfloor Heating Systems',
      description: 'Electric underfloor heating installation for comfortable, efficient home heating.',
    },
    {
      icon: Flame,
      title: 'Electric Heating Systems',
      description: 'Installation and maintenance of storage heaters and other electric heating solutions.',
    },
    {
      icon: Plug,
      title: 'Extra Sockets & Lighting',
      description: 'Additional power points and light fittings installed wherever you need them.',
    },
    {
      icon: Bell,
      title: 'Smoke Alarms',
      description: 'Hard-wired smoke and carbon monoxide detector installation for improved safety.',
    },
    {
      icon: Lock,
      title: 'Security Lighting',
      description: 'Motion-activated and timed security lighting to protect your property.',
    },
    {
      icon: Search,
      title: 'Fault Finding & Rectification',
      description: 'Expert diagnosis and repair of electrical faults, from tripping circuits to failed appliances.',
    },
    {
      icon: FileText,
      title: 'Electrical Installation Condition Reports',
      description: 'Comprehensive testing and certification for landlords, home buyers and insurance purposes.',
    },
  ];

  const didYouKnow = [
    'It is illegal to install new wiring or make alterations to existing wiring that does not comply with Part P of the building regulations.',
    'By law, homeowners and landlords must be able to prove that all new electrical work meets Part P building regulations.',
    'The local authority can insist that any work not meeting the building regulations is altered or removed.',
    'Without the relevant electrical safety and compliance certificates, you may have difficulty in selling your home.',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4 text-secondary" />
              <span className="text-white/90 text-sm font-medium">No Job Too Big or Small</span>
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">
              At A J Boyle Electrical no job is too big or too small. Below are some of the
              electrical services we can provide within Grantham and the surrounding areas.
            </p>
          </div>
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="w-full h-14">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Services List */}
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0"
                  >
                    <CardContent className="p-5">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                          <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-1 text-sm">{service.title}</h3>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Accreditations Card */}
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="bg-primary p-6">
                  <h3 className="text-white font-bold text-lg mb-2">Accreditations</h3>
                  <p className="text-white/80 text-sm">Trusted and certified</p>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {[
                      { src: '/NAPIT.png', alt: 'NAPIT Approved Contractor', desc: 'Approved Contractor' },
                      { src: '/TrustMark.png', alt: 'TrustMark Government Endorsed', desc: 'Government Endorsed' },
                      { src: '/FSB.png', alt: 'FSB Member', desc: 'Member' },
                    ].map((acc, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-muted">
                        <div className="w-16 h-10 flex-shrink-0 flex items-center justify-center bg-white rounded-lg px-1 py-1">
                          <img src={acc.src} alt={acc.alt} className="max-h-full max-w-full object-contain" />
                        </div>
                        <span className="text-sm text-muted-foreground">{acc.desc}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Card */}
              <Card className="border-0 shadow-lg bg-accent">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Get a Free Quote</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Call us to discuss your requirements
                  </p>
                  <Button size="lg" className="w-full" asChild>
                    <a href="tel:07872911027">07872 911 027</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Part P Info */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block text-center">
              Building Regulations
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Part P Compliance — We Handle It All
            </h2>
            <p className="text-muted-foreground text-center mb-8 leading-relaxed">
              We will deal with all aspects of Part P Building Regulations for you. There will be
              no additional building-control charges for the electrical work that we carry out and
              we will arrange, where applicable, for you to receive the required Building
              Regulations Compliance Certificate on completion of the work.
            </p>
            <p className="text-muted-foreground text-center mb-8">
              Please do not hesitate to give us a call or email us. We would be only too happy to
              discuss your requirements with you.
            </p>
            <div className="text-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Contact Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Did You Know Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Did You Know...?</h2>
            </div>

            <div className="space-y-4">
              {didYouKnow.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-start bg-accent rounded-xl p-5"
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need Electrical Work Done?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Contact us today for a free estimate. No obligation, just friendly advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <a href="tel:07872911027">
                  <Phone className="w-5 h-5 mr-2" />
                  07872 911 027
                </a>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white text-white hover:bg-white hover:text-primary"
                asChild
              >
                <Link to="/contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
