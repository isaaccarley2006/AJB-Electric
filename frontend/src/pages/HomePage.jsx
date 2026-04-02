import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  Phone,
  Zap,
  Shield,
  Clock,
  Award,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Home,
  Wrench,
  ThermometerSun,
  Lock,
  Settings,
  FileCheck,
} from 'lucide-react';

const HomePage = () => {
  const services = [
    {
      icon: Settings,
      title: 'Fuse Board Upgrades',
      description: 'Modern consumer unit installations for improved safety and compliance.',
    },
    {
      icon: Home,
      title: 'Kitchen & Bathroom',
      description: 'Complete electrical solutions for kitchen and bathroom renovations.',
    },
    {
      icon: Wrench,
      title: 'Full Rewires',
      description: 'Complete house rewiring with minimal disruption to your home.',
    },
    {
      icon: Lightbulb,
      title: 'Lighting Installation',
      description: 'Garden, ornamental and interior lighting design and installation.',
    },
    {
      icon: ThermometerSun,
      title: 'Heating Systems',
      description: 'Underfloor and electric heating system installation and repair.',
    },
    {
      icon: Lock,
      title: 'Security Lighting',
      description: 'Motion-activated and timed security lighting for your property.',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'NAPIT Approved',
      description: 'Fully qualified and Part P registered electrician.',
    },
    {
      icon: Award,
      title: 'Government Endorsed',
      description: 'TrustMark approved for quality assurance.',
    },
    {
      icon: Clock,
      title: 'Flexible Service',
      description: 'Working around your schedule for minimal disruption.',
    },
    {
      icon: FileCheck,
      title: '6 Year Guarantee',
      description: 'All notified work covered by our quality guarantee.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
                <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Serving Grantham & Surrounding Areas</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Your Local
                <span className="block text-secondary">Trusted Electrician</span>
              </h1>

              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto lg:mx-0">
                A family-run electrical business providing friendly, professional and reliable service
                across Lincolnshire, Nottinghamshire & Leicestershire.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <Button variant="hero" size="xl" asChild>
                  <a href="tel:07872911027">
                    <Phone className="w-5 h-5 mr-2" />
                    Call 07872 911 027
                  </a>
                </Button>
                <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link to="/contact">
                    Get Free Estimate
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-6 justify-center lg:justify-start">
                {['NAPIT', 'TrustMark', 'FSB'].map((badge, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-white/90 font-medium text-sm">{badge} Approved</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image/Card */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop"
                    alt="Professional electrician at work"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">Professional Service</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      All work completed to the highest standards with full certification provided.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium">Part P Certified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium">Fully Insured</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-secondary text-foreground px-6 py-4 rounded-2xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <Zap className="w-8 h-8" />
                    <div>
                      <span className="block text-2xl font-bold">Free</span>
                      <span className="text-sm">Estimates</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-white shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Friendly, Professional &{' '}
                <span className="text-primary">Reliable Service</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                A J Boyle Electrical is a small, family run electrical business serving Grantham and
                the surrounding area of Lincolnshire, Nottinghamshire & Leicestershire.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We cover all aspects of domestic electrical work, both indoors and out – so whether
                you need an electrician to install a new light, undertake a complete rewire or solve
                an electrical problem, we can help.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Customer satisfaction is our priority',
                  'Flexible service around your schedule',
                  'Free, friendly advice in plain English',
                  'Swift, tidy and timely completion',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop"
                  alt="A J Boyle Electrical service van"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="block text-sm text-muted-foreground">Call us today</span>
                    <span className="font-bold text-lg text-foreground">07872 911 027</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Electrical Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From small repairs to complete rewires, no job is too big or too small.
              All work certified and compliant with Part P building regulations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0"
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need an Electrician in Grantham?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Call us for a free, no-obligation estimate. We're happy to discuss your requirements
              and provide friendly, honest advice.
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
                <Link to="/contact">Contact Online</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
