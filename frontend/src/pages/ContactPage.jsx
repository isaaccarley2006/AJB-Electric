import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent } from '../components/ui/card';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    mathAnswer: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Simple math captcha
  const mathQuestion = { a: 3, b: 1 };
  const correctAnswer = mathQuestion.a + mathQuestion.b;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate math captcha
    if (parseInt(formData.mathAnswer) !== correctAnswer) {
      toast.error('Please check your answer to the security question.');
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Message sent successfully! We will be in touch soon.');
  };

  const serviceAreas = [
    'Grantham',
    'Sleaford',
    'Stamford',
    'Bourne',
    'Lincoln',
    'Newark',
    'Bingham',
    'Melton Mowbray',
    'Oakham',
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
              <Phone className="w-4 h-4 text-secondary" />
              <span className="text-white/90 text-sm font-medium">Free Estimates</span>
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Get In Touch
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">
              If you would like a free estimate or advice, or wish to book our services, please
              contact us today.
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

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>

              {isSubmitted ? (
                <Card className="border-0 shadow-lg bg-accent">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for contacting A J Boyle Electrical. We will be in touch with you
                      shortly.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <Label htmlFor="name">Your Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="mt-1.5"
                          placeholder="John Smith"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="mt-1.5"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="mt-1.5"
                          placeholder="07xxx xxxxxx"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Your Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className="mt-1.5"
                          placeholder="Please describe your electrical requirements..."
                          rows={5}
                        />
                      </div>

                      {/* Math Captcha */}
                      <div className="bg-accent rounded-lg p-4">
                        <Label htmlFor="mathAnswer">Are you human? *</Label>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-foreground font-medium">
                            {mathQuestion.a} + {mathQuestion.b} =
                          </span>
                          <Input
                            id="mathAnswer"
                            name="mathAnswer"
                            value={formData.mathAnswer}
                            onChange={handleChange}
                            required
                            className="w-20"
                            placeholder="?"
                          />
                        </div>
                      </div>

                      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <span className="animate-spin mr-2">...</span>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-6">
              {/* Contact Details */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-6">Contact Details</h3>

                  <div className="space-y-5">
                    <a
                      href="mailto:anthony@ajboyleelectrical.co.uk"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                        <Mail className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Email</span>
                        <span className="block font-medium text-foreground">
                          anthony@ajboyleelectrical.co.uk
                        </span>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Address</span>
                        <address className="not-italic font-medium text-foreground">
                          <span className="text-primary">A J Boyle Electrical</span>
                          <br />
                          4 Carnoustie Close
                          <br />
                          Grantham, Lincs
                          <br />
                          NG31 9FF
                        </address>
                      </div>
                    </div>

                    <a href="tel:07872911027" className="flex items-start gap-4 group">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                        <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Mobile</span>
                        <span className="block text-xl font-bold text-foreground">
                          07872 911 027
                        </span>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-64 bg-muted relative">
                  <iframe
                    title="A J Boyle Electrical Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38680.13775765682!2d-0.6728!3d52.9118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4879a1c7b1c3b1c3%3A0x4b3b3b3b3b3b3b3b!2sGrantham!5e0!3m2!1sen!2suk!4v1234567890123!5m2!1sen!2suk"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  />
                </div>
                <CardContent className="p-4 bg-accent">
                  <p className="text-sm text-center">
                    <span className="text-primary font-semibold">A J Boyle Electrical</span>{' '}
                    provides an electrical service within Grantham and the surrounding area of
                    Lincolnshire, Nottinghamshire & Leicestershire.
                  </p>
                </CardContent>
              </Card>

              {/* Service Areas */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Areas We Cover</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Electrician – A J Boyle Electrical covers:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {serviceAreas.map((area, index) => (
                      <span
                        key={index}
                        className="bg-primary/10 text-primary text-xs font-medium px-3 py-1.5 rounded-full"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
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
              Prefer to Call?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              We're happy to discuss your requirements over the phone. Call us for a free,
              no-obligation estimate.
            </p>
            <Button variant="hero" size="xl" asChild>
              <a href="tel:07872911027">
                <Phone className="w-5 h-5 mr-2" />
                07872 911 027
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
