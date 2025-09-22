import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const handleLinkClick = (link: string) => {
    console.log('Footer link clicked:', link);
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" fill="currentColor" />
              </div>
              <span className="text-xl font-semibold text-foreground">ThePetNest</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Connecting pet owners with loving pet sitters across India - completely free of cost.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-pet-success rounded-full"></div>
              <span>100% Free Platform</span>
            </div>
          </div>

          {/* For Pet Owners */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">For Pet Owners</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleLinkClick('find-sitters')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-find-sitters"
                >
                  Find Pet Sitters
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('post-request')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-post-request"
                >
                  Post a Request
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('safety-tips')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-safety-tips"
                >
                  Safety Tips
                </button>
              </li>
            </ul>
          </div>

          {/* For Pet Sitters */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">For Pet Sitters</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleLinkClick('become-sitter')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-become-sitter"
                >
                  Become a Sitter
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('sitter-guide')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-sitter-guide"
                >
                  Sitter Guide
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('community')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-community"
                >
                  Community
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span data-testid="contact-email">hello@thepetnest.in</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span data-testid="contact-phone">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span data-testid="contact-location">Available across India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-card-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 ThePetNest. Made with love for pets and their families.
          </p>
          <div className="flex gap-6 text-sm">
            <button 
              onClick={() => handleLinkClick('privacy')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="footer-privacy"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => handleLinkClick('terms')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="footer-terms"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}