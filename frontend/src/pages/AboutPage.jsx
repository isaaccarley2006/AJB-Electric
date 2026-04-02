import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import {
  Phone,
  Award,
  Shield,
  FileCheck,
  CheckCircle,
  ArrowRight,
  Users,
  Clock,
  ThumbsUp,
} from 'lucide-react';

const AboutPage = () => {
  const qualifications = [
    {
      icon: Shield,
      title: 'A High Standard of Workmanship',
      description:
        'NAPIT regularly assess us to ensure that our work continues to meet the relevant technical and safety standards.',
    },
    {
      icon: FileCheck,
      title: 'Compliance with Regulations',
      description:
        'All our work will meet the latest electrical installation standards and be accompanied by the appropriate certification.',
    },
    {
      icon: Award,
      title: 'Certification',
      description:
        'On completion you will receive an Electrical Installation Certificate or Minor Works Certificate that confirms work meets BS7671.',
    },
    {
      icon: ThumbsUp,
      title: 'Government Approved',
      description:
        'As a TrustMark Approved Electrician, we have government endorsed standards and carry out business ethically.',
    },
    {
      icon: Clock,
      title: 'Six Year Guarantee',
      description:
        'Householders have the peace of mind that the notified works are covered by a six year work quality guarantee.',
    },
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
              <Users className="w-4 h-4 text-secondary" />
              <span className="text-white/90 text-sm font-medium">Family Run Business</span>
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About Us
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">
              A J Boyle Electrical is committed to providing a friendly, reliable and quality
              electrical service to customers in Grantham and the surrounding area.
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

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Text Content */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Your Local <span className="text-primary">Trusted Electrician</span>
              </h2>

              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  A J Boyle Electrical is committed to providing a friendly, reliable and quality
                  electrical service to customers in Grantham and the surrounding area of
                  Lincolnshire, Nottinghamshire & Leicestershire.
                </p>

                <div className="bg-accent rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-primary mb-2">Anthony Boyle</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Anthony is a NAPIT assessed and Part P approved electrician. Qualified to the
                    current 18th Edition BS7671 IEE Wiring Regulations, you can be assured that all
                    work is certified and registered where necessary, thus complying with Part P of
                    the Building Regulations.
                  </p>
                </div>

                <div className="bg-accent rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-primary mb-2">Amanda Boyle</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Amanda looks after the administrative side of the business, enabling Anthony to
                    focus on the electrical aspects.
                  </p>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  For further information and advice please{' '}
                  <Link to="/contact" className="text-primary font-semibold hover:underline">
                    Contact Us
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Images */}
            <div className="space-y-6">
              <div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=350&fit=crop"
                    alt="Kitchen before electrical work"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <p className="text-center text-sm font-medium text-muted-foreground mt-3">Kitchen — Before</p>
              </div>

              <div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=350&fit=crop"
                    alt="Kitchen after electrical work"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <p className="text-center text-sm font-medium text-muted-foreground mt-3">Kitchen — After</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Provide */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Promise
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              We Provide You With
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quality workmanship, full compliance and peace of mind on every job.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 [&>:last-child]:md:col-start-1 [&>:last-child]:lg:col-start-2">
            {qualifications.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Accreditations</h2>
            <p className="text-muted-foreground">
              We are proud members of these industry-recognised organisations.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {[
              { src: '/NAPIT.png', alt: 'NAPIT Approved Contractor', tagline: 'Approved Contractor' },
              { src: '/TrustMark.png', alt: 'TrustMark Government Endorsed Quality', tagline: 'Government Endorsed Quality' },
              { src: '/FSB.png', alt: 'FSB Member', tagline: 'Member' },
            ].map((acc, index) => (
              <div key={index} className="text-center">
                <div className="h-20 w-44 bg-white border border-border rounded-xl shadow-card flex items-center justify-center mx-auto mb-3 px-4 py-2">
                  <img
                    src={acc.src}
                    alt={acc.alt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="text-sm text-muted-foreground font-medium">{acc.tagline}</span>
              </div>
            ))}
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
              Ready to Get Started?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Contact us today for a free, no-obligation estimate on your electrical work.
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

export default AboutPage;
