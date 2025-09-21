import React from 'react';
import { Shield, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h3 className="text-xl font-bold">SafeLearn</h3>
                <p className="text-sm text-muted">Disaster Preparedness Education</p>
              </div>
            </div>
            <p className="text-muted leading-relaxed">
              Empowering educational institutions across India with comprehensive disaster preparedness training and emergency response education.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <nav className="space-y-2">
              <a href="#modules" className="block text-muted hover:text-primary transition-colors">
                Learning Modules
              </a>
              <a href="#drills" className="block text-muted hover:text-primary transition-colors">
                Virtual Drills
              </a>
              <a href="#dashboard" className="block text-muted hover:text-primary transition-colors">
                Dashboard
              </a>
              <a href="#emergency" className="block text-muted hover:text-primary transition-colors">
                Emergency Contacts
              </a>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Resources</h4>
            <nav className="space-y-2">
              <a href="#" className="block text-muted hover:text-primary transition-colors flex items-center">
                NDMA Guidelines
                <ExternalLink className="h-3 w-3 ml-1" />
              </a>
              <a href="#" className="block text-muted hover:text-primary transition-colors">
                Training Materials
              </a>
              <a href="#" className="block text-muted hover:text-primary transition-colors">
                Certification
              </a>
              <a href="#" className="block text-muted hover:text-primary transition-colors">
                Support Center
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted">support@safelearn.gov.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted">1800-123-SAFE (7233)</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span className="text-muted">
                  Department of Higher Education<br />
                  Government of Punjab<br />
                  Chandigarh, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-muted/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted text-sm">
              © 2024 SafeLearn. Developed in partnership with NDMA & Government of Punjab.
            </div>
            <div className="flex space-x-6 text-sm text-muted">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;