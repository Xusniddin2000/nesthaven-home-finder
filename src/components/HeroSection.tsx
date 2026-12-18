import { Search, MapPin, ChevronDown, ArrowUpRight, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import CityBackground from "./CityBackground";
import { useState } from "react";

const HeroSection = () => {
  const [filters, setFilters] = useState(false);
  return <section className="hero-section" aria-labelledby="hero-title">
    <div className="hero-frame">
      <CityBackground />
      <div className="hero-content">
        <span className="hero-eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> YANGI MANZIL. YANGI HAYOT.</span>
        <h1 id="hero-title">Shunchaki uy emas.<br /><span>O‘zingizga mos hayot.</span></h1>
        <p>Shahar ritmidan sokin mahallalargacha —<br className="hidden sm:block" /> sizni uydek his qildiradigan manzilni toping.</p>
        <a href="#mulklar" className="hero-link">Yangi manzilingizni kashf eting <ArrowUpRight size={19} /></a>
      </div>
      <div className="hero-caption"><MapPin size={15} /><span>Yashash uchun yangi ilhom</span></div>
    </div>
    <div className="search-panel">
      <div className="search-heading"><span className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-primary" /> Sizning uyingiz shu yerdan boshlanadi</span><button type="button" aria-expanded={filters} className="filter-toggle" onClick={() => setFilters(!filters)}><SlidersHorizontal size={16} /> Filtrlar</button></div>
      <form className="search-fields" onSubmit={(e) => { e.preventDefault(); document.getElementById("mulklar")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}>
        <label className="search-field location-field"><span>QAYERDA?</span><div><MapPin size={18} className="text-primary" /><input aria-label="Shahar yoki tuman" list="locations" placeholder="Shahar yoki tuman" /><datalist id="locations"><option value="Toshkent" /><option value="Samarqand" /><option value="Chilonzor" /></datalist></div></label>
        <label className="search-field"><span>MULK TURI</span><div><select aria-label="Mulk turi"><option value="">Barcha uylar</option><option value="apartment">Kvartira</option><option value="house">Uy</option><option value="studio">Studiya</option><option value="penthouse">Penthouse</option></select><ChevronDown size={16} /></div></label>
        <label className="search-field"><span>NARX ORALIG‘I</span><div><select aria-label="Narx oralig‘i"><option>Istalgan narx</option><option>$500 gacha</option><option>$500 – $1,000</option><option>$1,000 dan yuqori</option></select><ChevronDown size={16} /></div></label>
        <Button type="submit" size="lg" className="search-submit"><Search size={19} /> Uylarni ko‘rish</Button>
        {filters && <label className="search-field extra-filter"><span>XONALAR SONI</span><div><select aria-label="Xonalar soni"><option>Istalgan</option><option>1 xona</option><option>2 xona</option><option>3+ xona</option></select><ChevronDown size={16} /></div></label>}
      </form>
      <p className="search-note">Namuna takliflar bilan tanishing. Qidiruv xizmatiga ulanish hali yoqilmagan.</p>
    </div>
    <div className="hero-trust page-container"><span><ShieldCheck size={18} /> Ishonch bilan tanlang</span><span>Qulay uylar</span><span>Shaffof takliflar</span><span>Bir joyda, siz uchun</span></div>
  </section>;
};
export default HeroSection;
