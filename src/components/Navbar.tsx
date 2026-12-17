import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Heart, Menu, Moon, Sun, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { usePropertyExperience } from "@/hooks/use-property-experience";
import { cn } from "@/lib/utils";

const links = [
  { label: "Bosh sahifa", to: "/" },
  { label: "Uylar", to: "/?view=search" },
  { label: "Qanday ishlaydi", to: "/#how-it-works" },
  { label: "Biz haqimizda", to: "/#about" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { favorites } = usePropertyExperience();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [location.pathname, location.search, location.hash]);

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
      isScrolled || isMenuOpen
        ? "border-border bg-background/95 shadow-card backdrop-blur-xl"
        : "border-transparent bg-background/75 backdrop-blur-md",
    )}>
      <nav className="section-shell flex h-[72px] items-center justify-between" aria-label="Asosiy navigatsiya">
        <BrandLogo />

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="rounded-lg px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" size="icon" className="relative" aria-label="Saralangan uylar">
            <Link to="/?view=favorites">
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                  {favorites.length}
                </span>
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Kunduzgi rejimni yoqish" : "Tungi rejimni yoqish"}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button asChild className="ml-1">
            <Link to="/auth">Kirish</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button asChild variant="ghost" size="icon" className="relative" aria-label="Saralangan uylar">
            <Link to="/?view=favorites">
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-accent" />}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </nav>

      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-border bg-background px-4 pb-6 pt-3 md:hidden">
          <div className="mx-auto flex max-w-lg flex-col gap-1">
            {links.map((link) => (
              <Link key={link.label} to={link.to} className="rounded-xl px-4 py-3.5 font-semibold text-foreground hover:bg-secondary">
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-4">
              <Button variant="outline" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                {theme === "dark" ? <Sun /> : <Moon />}
                {theme === "dark" ? "Kunduzgi" : "Tungi rejim"}
              </Button>
              <Button asChild><Link to="/auth">Kirish</Link></Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
