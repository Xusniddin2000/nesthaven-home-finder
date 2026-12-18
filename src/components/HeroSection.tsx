import { Search, MapPin, Home, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-apartment.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern apartment interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 animate-fade-in">
            <Home className="w-4 h-4" />
            O'zingizga mos uyni toping
          </span>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Orzuyingizdagi uyni
            <span className="block text-primary"> birgalikda topamiz</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Minglab premium mulklar orasidan o'zingizga mos variantni tanlang. 
            Biz bilan ijara jarayoni oson va ishonchli.
          </p>

          {/* Search Box */}
          <div className="bg-card rounded-2xl p-4 shadow-card-hover animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Shahar yoki tuman kiriting..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex-1 relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <select className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary border-0 text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Mulk turi</option>
                  <option value="apartment">Kvartira</option>
                  <option value="house">Uy</option>
                  <option value="studio">Studiya</option>
                  <option value="penthouse">Penthouse</option>
                </select>
              </div>
              <Button variant="hero" size="lg" className="gap-2">
                <Search className="w-5 h-5" />
                Qidirish
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div>
              <p className="text-3xl font-bold text-primary-foreground">5000+</p>
              <p className="text-primary-foreground/70 text-sm">Mulklar</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-foreground">2500+</p>
              <p className="text-primary-foreground/70 text-sm">Mamnun mijozlar</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-foreground">50+</p>
              <p className="text-primary-foreground/70 text-sm">Shaharlar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
