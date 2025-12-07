import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="font-display text-2xl font-bold tracking-wider">
                <span className="text-foreground">Pro</span>
                <span className="text-primary">Worldz</span>
              </span>
            </Link>
            <p className="text-muted-foreground">
              Think Own. Build Own. Next Thing Own.
            </p>
            <p className="text-sm text-muted-foreground">
              Empowering the next generation of cybersecurity professionals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/courses" className="text-muted-foreground hover:text-primary transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Programs</h4>
            <ul className="space-y-3">
              <li className="text-muted-foreground">Bug Hunter Elite</li>
              <li className="text-muted-foreground">Ethical Hacking</li>
              <li className="text-muted-foreground">Web Development</li>
              <li className="text-muted-foreground">AI & IoT</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm">info.secureworldz@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm">+91 78450 88387</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm">Kovalam, Chengalpattu 603112</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Instagram className="w-4 h-4 text-primary" />
                <a 
                  href="https://www.instagram.com/thecyberjai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm hover:text-primary transition-colors"
                >
                  @thecyberjai
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 ProWorldz. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Founded by Jaiganesh Lakshmanan
          </p>
        </div>
      </div>
    </footer>
  );
}
