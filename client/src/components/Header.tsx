import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Menu, X } from 'lucide-react';

interface HeaderProps {
  onLoginClick?: () => void;
  onSignupClick?: () => void;
}

export default function Header({ onLoginClick, onSignupClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLoginClick = () => {
    console.log('Login clicked');
    onLoginClick?.();
  };

  const handleSignupClick = () => {
    console.log('Signup clicked');
    onSignupClick?.();
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log('Menu toggled:', !isMenuOpen);
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" fill="currentColor" />
            </div>
            <span className="text-xl font-semibold text-foreground">ThePetNest</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">
              How It Works
            </a>
            <a href="#find-sitters" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-find-sitters">
              Find Sitters
            </a>
            <a href="#become-sitter" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-become-sitter">
              Become a Sitter
            </a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" onClick={handleLoginClick} data-testid="button-login">
              Log In
            </Button>
            <Button onClick={handleSignupClick} data-testid="button-signup">
              Sign Up Free
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={handleMenuToggle}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <nav className="py-4 space-y-4">
              <a href="#how-it-works" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-link-how-it-works">
                How It Works
              </a>
              <a href="#find-sitters" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-link-find-sitters">
                Find Sitters
              </a>
              <a href="#become-sitter" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-link-become-sitter">
                Become a Sitter
              </a>
              <div className="flex gap-3 pt-4">
                <Button variant="ghost" className="flex-1" onClick={handleLoginClick} data-testid="mobile-button-login">
                  Log In
                </Button>
                <Button className="flex-1" onClick={handleSignupClick} data-testid="mobile-button-signup">
                  Sign Up Free
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}