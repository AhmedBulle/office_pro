import { Link } from '@inertiajs/react';
import { Button } from './button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-sm">
              W
            </div>
            <span className="font-heading font-bold text-lg text-white">WorkForce Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-white transition-colors">
              Features
            </a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">
              About
            </a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/login">
              <Button className="bg-primary hover:bg-primary/90 text-white">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-muted-foreground hover:text-white transition-colors py-2">
                Features
              </a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors py-2">
                Pricing
              </a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors py-2">
                About
              </a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors py-2">
                Contact
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Link href="/login">
                  <Button variant="ghost" className="w-full text-white">
                    Sign In
                  </Button>
                </Link>
                <Link href="/login">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}