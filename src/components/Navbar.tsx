import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const close = () => setIsMenuOpen(false);
  return <header className="site-header">
    <nav className="page-container" aria-label="Asosiy navigatsiya">
      <div className="flex h-20 items-center justify-between gap-4">
        <Link to="/" className="brand" aria-label="NestHaven bosh sahifa"><span className="brand-mark"><Home size={23} strokeWidth={1.8} /></span><span>Nest<span className="text-primary">Haven</span><span className="brand-dot">.</span></span></Link>
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium"><Link to="/" className="text-primary">Bosh sahifa</Link><Link to="/#mulklar">Uylar</Link><Link to="/#afzalliklar">Biz haqimizda</Link><Link to="/#aloqa">Aloqa</Link></div>
        <div className="flex items-center gap-2 md:gap-4"><ThemeToggle /><Link to="/auth" className="hidden md:block text-sm font-semibold">Kirish</Link><Button asChild className="hidden md:inline-flex rounded-full"><Link to="/auth?mode=signup">Ro'yxatdan o'tish <ArrowUpRight size={16} /></Link></Button><button type="button" className="theme-toggle lg:hidden" aria-label={isMenuOpen ? "Menyuni yopish" : "Menyuni ochish"} aria-expanded={isMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X /> : <Menu />}</button></div>
      </div>
      {isMenuOpen && <div id="mobile-menu" className="mobile-menu"><Link to="/" onClick={close}>Bosh sahifa</Link><Link to="/#mulklar" onClick={close}>Uylar</Link><Link to="/#afzalliklar" onClick={close}>Biz haqimizda</Link><Link to="/#aloqa" onClick={close}>Aloqa</Link><div className="flex gap-3"><Button asChild variant="outline"><Link to="/auth" onClick={close}>Kirish</Link></Button><Button asChild><Link to="/auth?mode=signup" onClick={close}>Ro'yxatdan o'tish</Link></Button></div></div>}
    </nav>
  </header>;
};
export default Navbar;
