import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { BadgeCheck, Building2, MapPin, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import heroImage from "@/assets/hero-apartment.jpg";

const selectClass = "h-12 w-full rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const HeroSection = () => {
  const navigate = useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams({ view: "search" });
    ["location", "maxPrice", "beds", "type", "deal"].forEach((key) => {
      const value = String(data.get(key) || "");
      if (value) params.set(key, value);
    });
    navigate(`/?${params.toString()}`);
  };

  const applyExtraFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams({ view: "search" });
    const minPrice = String(data.get("minPrice") || "");
    if (minPrice) params.set("minPrice", minPrice);
    if (data.get("featured")) params.set("featured", "true");
    setFiltersOpen(false);
    navigate(`/?${params.toString()}`);
  };

  return (
    <section className="relative flex min-h-[820px] items-center overflow-hidden pb-16 pt-28 lg:min-h-[860px]">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Shahar manzarali zamonaviy kvartira interyeri" className="h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-hero-scrim/95 via-hero-scrim/75 to-hero-scrim/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-hero-scrim/70 via-transparent to-hero-scrim/20" />
      </div>

      <div className="section-shell relative z-10">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hero-foreground/20 bg-hero-foreground/10 px-4 py-2 text-xs font-bold text-hero-foreground backdrop-blur-md animate-fade-in">
            <BadgeCheck className="h-4 w-4" />
            5 000+ tekshirilgan uy-joy e’loni
          </div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-hero-foreground sm:text-5xl lg:text-[4.5rem] animate-fade-in">
            Yangi uy. Yangi boshlanish. <span className="text-primary">Sizning manzilingiz.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-hero-foreground/80 sm:text-lg animate-fade-in">
            O‘zingizga mos uyni bir necha daqiqada toping. Har bir e’lon tekshirilgan, har bir qadam sodda va tushunarli.
          </p>

          <div className="mt-9 rounded-[1.75rem] border border-hero-foreground/20 bg-card p-4 text-foreground shadow-panel sm:p-5 animate-scale-in">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex rounded-xl bg-secondary p-1" role="group" aria-label="E’lon turi">
                <label className="cursor-pointer rounded-lg px-4 py-2.5 text-sm font-bold transition-colors has-[:checked]:bg-card has-[:checked]:text-primary has-[:checked]:shadow-sm">
                  <input type="radio" name="deal" value="rent" defaultChecked className="sr-only" form="hero-search" />
                  Ijara
                </label>
                <label className="cursor-pointer rounded-lg px-4 py-2.5 text-sm font-bold text-muted-foreground transition-colors has-[:checked]:bg-card has-[:checked]:text-primary has-[:checked]:shadow-sm">
                  <input type="radio" name="deal" value="sale" className="sr-only" form="hero-search" />
                  Sotib olish
                </label>
              </div>
              <Dialog open={filtersOpen} onOpenChange={setFiltersOpen}>
                <DialogTrigger asChild>
                  <Button type="button" variant="ghost" size="sm"><SlidersHorizontal /> Filtrlar</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Qo‘shimcha filtrlar</DialogTitle>
                    <DialogDescription>Qidiruvni o‘zingizga moslab aniqlashtiring.</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={applyExtraFilters} className="space-y-5 pt-2">
                    <div>
                      <label htmlFor="hero-min-price" className="field-label">Minimal narx, $</label>
                      <Input id="hero-min-price" name="minPrice" type="number" min="0" placeholder="Masalan, 300" className="h-12" />
                    </div>
                    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-secondary p-4 text-sm font-semibold">
                      <input type="checkbox" name="featured" value="true" className="h-5 w-5 accent-[hsl(var(--primary))]" />
                      Faqat premium tavsiyalar
                    </label>
                    <Button type="submit" className="w-full" size="lg">Filtrlarni qo‘llash</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <form id="hero-search" onSubmit={handleSearch} className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_0.8fr_1fr_auto]">
              <div className="relative md:col-span-2 xl:col-span-1">
                <label htmlFor="hero-location" className="sr-only">Shahar yoki tuman</label>
                <MapPin className="pointer-events-none absolute left-3.5 top-3.5 z-10 h-5 w-5 text-muted-foreground" />
                <Input id="hero-location" name="location" list="hero-locations" placeholder="Shahar yoki tuman" className="h-12 pl-11" autoComplete="off" />
                <datalist id="hero-locations">
                  <option value="Toshkent" />
                  <option value="Chilonzor" />
                  <option value="Mirzo Ulug‘bek" />
                  <option value="Yakkasaroy" />
                  <option value="Samarqand" />
                </datalist>
              </div>
              <div>
                <label htmlFor="hero-price" className="sr-only">Maksimal narx</label>
                <select id="hero-price" name="maxPrice" defaultValue="" className={selectClass}>
                  <option value="">Narx oralig‘i</option>
                  <option value="500">$500 gacha</option>
                  <option value="800">$800 gacha</option>
                  <option value="1200">$1 200 gacha</option>
                  <option value="2000">$2 000 gacha</option>
                </select>
              </div>
              <div>
                <label htmlFor="hero-beds" className="sr-only">Xonalar soni</label>
                <select id="hero-beds" name="beds" defaultValue="" className={selectClass}>
                  <option value="">Xonalar</option>
                  <option value="1">1+ xona</option>
                  <option value="2">2+ xona</option>
                  <option value="3">3+ xona</option>
                  <option value="4">4+ xona</option>
                </select>
              </div>
              <div>
                <label htmlFor="hero-type" className="sr-only">Mulk turi</label>
                <select id="hero-type" name="type" defaultValue="" className={selectClass}>
                  <option value="">Mulk turi</option>
                  <option value="apartment">Kvartira</option>
                  <option value="house">Hovli</option>
                  <option value="studio">Studiya</option>
                  <option value="penthouse">Penthouse</option>
                </select>
              </div>
              <Button type="submit" size="lg" className="md:col-span-2 xl:col-span-1 xl:w-auto">
                <Search className="h-5 w-5" /> Qidirish
              </Button>
            </form>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-hero-foreground/75">
            <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4" /> Tekshirilgan mulkdorlar</span>
            <span className="inline-flex items-center gap-2"><Building2 className="h-4 w-4" /> Haqiqiy rasmlar</span>
            <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4" /> Shaxsiy tavsiyalar</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
