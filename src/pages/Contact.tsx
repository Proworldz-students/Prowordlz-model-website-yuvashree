import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Instagram, Send, MessageSquare } from 'lucide-react';
import officeImage from '@/assets/office-location.jpg';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'info.secureworldz@gmail.com',
    href: 'mailto:info.secureworldz@gmail.com',
  },
  {
    icon: Phone,
    title: 'Phone / WhatsApp',
    value: '+91 78450 88387',
    href: 'https://wa.me/917845088387',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Kovalam, Chengalpattu 603112',
    href: 'https://maps.google.com/?q=Kovalam,Chengalpattu',
  },
  {
    icon: Instagram,
    title: 'Instagram',
    value: '@thecyberjai',
    href: 'https://www.instagram.com/thecyberjai',
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Message Sent!',
      description: "We'll get back to you as soon as possible.",
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about our courses or want to collaborate? 
              We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="font-display text-2xl font-bold mb-8 text-foreground">
                Contact <span className="text-primary">Information</span>
              </h2>

              <div className="space-y-6 mb-12">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted-foreground">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30">
                <div className="flex items-center gap-3 mb-4">
                  <MessageSquare className="w-6 h-6 text-primary" />
                  <h3 className="font-display font-semibold text-foreground">Quick Support</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Need immediate assistance? Reach out via WhatsApp for quick responses.
                </p>
                <a
                  href="https://wa.me/917845088387"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="default" className="w-full">
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-display text-2xl font-bold mb-8 text-foreground">
                Send us a <span className="text-primary">Message</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="bg-card"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="bg-card"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                    className="bg-card"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your inquiry..."
                    rows={6}
                    required
                    className="bg-card resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl font-bold mb-4 text-foreground">
              Find <span className="text-primary">Us</span>
            </h2>
            <p className="text-muted-foreground mb-6">
              Visit our office in Kovalam, Chengalpattu
            </p>
            <a 
              href="https://www.google.com/maps?q=12.7914,80.2542&z=15" 
              target="_blank"
              rel="noopener noreferrer"
              className="block group cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setShowMap(true);
              }}
            >
              <div className="relative rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 max-w-md mx-auto">
                <img 
                  src={officeImage} 
                  alt="ProWorldz Office Location" 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end justify-center p-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-primary" />
                      <p className="text-foreground font-medium text-sm">Kovalam, Chengalpattu 603112</p>
                    </div>
                    <p className="text-muted-foreground text-xs">Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </a>

            {showMap && (
              <div className="mt-6 max-w-md mx-auto rounded-xl overflow-hidden border border-border">
                <iframe
                  title="ProWorldz Office on Google Maps"
                  src="https://www.google.com/maps?q=12.7914,80.2542&z=16&output=embed"
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
