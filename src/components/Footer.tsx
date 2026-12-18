import { Link } from "react-router-dom";
import { Home, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer id="aloqa" className="site-footer">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                <Home className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">NestHaven</span>
            </Link>
            <p className="footer-muted text-sm leading-relaxed mb-6">
              Orzuyingizdagi uyni topishda ishonchli hamkoringiz. 
              Biz bilan qulaylik va ishonch bir joyda.
            </p>
            <div className="flex gap-3">
              <a href="#aloqa" aria-label="Ijtimoiy tarmoq" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#aloqa" aria-label="Ijtimoiy tarmoq" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#aloqa" aria-label="Ijtimoiy tarmoq" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Tezkor havolalar</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="footer-muted hover:text-primary transition-colors text-sm">
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link to="/" className="footer-muted hover:text-primary transition-colors text-sm">
                  Mulklar
                </Link>
              </li>
              <li>
                <Link to="/" className="footer-muted hover:text-primary transition-colors text-sm">
                  Biz haqimizda
                </Link>
              </li>
              <li>
                <Link to="/" className="footer-muted hover:text-primary transition-colors text-sm">
                  Aloqa
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Aloqa</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="footer-muted text-sm">
                  Toshkent shahri, Amir Temur ko'chasi, 15
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="footer-muted text-sm">+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="footer-muted text-sm">info@nesthaven.uz</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6">Yangiliklar</h3>
            <p className="footer-muted text-sm mb-4">
              Eng so'nggi takliflar va yangiliklar haqida birinchi bo'lib xabar oling.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email manzilingiz"
                aria-label="Yangiliklar uchun email"
                className="min-w-0 flex-1 px-4 py-2 rounded-lg bg-primary-foreground/10 border-0 text-primary-foreground placeholder:footer-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button aria-label="Yangiliklarga obuna bo‘lish" variant="hero" size="icon" className="shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t footer-border">
        <div className="page-container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm footer-muted">
            <p>© 2026 NestHaven. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-6">
              <Link to="/" className="hover:text-primary transition-colors">
                Maxfiylik siyosati
              </Link>
              <Link to="/" className="hover:text-primary transition-colors">
                Foydalanish shartlari
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
