import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-button">
              <Home className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">NestPick</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Bosh sahifa
            </Link>
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Mulklar
            </Link>
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Biz haqimizda
            </Link>
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Aloqa
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="default">
                Kirish
              </Button>
            </Link>
            <Link to="/auth?mode=signup">
              <Button variant="hero" size="default">
                Ro'yxatdan o'tish
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Bosh sahifa
              </Link>
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Mulklar
              </Link>
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Biz haqimizda
              </Link>
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Aloqa
              </Link>
              <div className="flex gap-3 pt-4 border-t border-border">
                <Link to="/auth" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Kirish
                  </Button>
                </Link>
                <Link to="/auth?mode=signup" className="flex-1">
                  <Button variant="hero" className="w-full">
                    Ro'yxatdan o'tish
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
