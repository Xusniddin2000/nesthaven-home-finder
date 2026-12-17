import { Link } from "react-router-dom";
import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { properties } from "@/lib/properties";

const FeaturedProperties = () => {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="featured-heading">
      <div className="section-shell">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow"><Sparkles className="h-4 w-4" /> Siz uchun tanlandi</span>
            <h2 id="featured-heading" className="section-heading">Tavsiya etilgan uylar</h2>
            <p className="mt-4 leading-7 text-muted-foreground">Yuqori baholangan, qulay joylashuvga ega va so‘nggi kunlarda eng ko‘p ko‘rilgan e’lonlar.</p>
          </div>
          <Button asChild variant="outline" className="self-start md:self-auto">
            <Link to="/?view=search">Barcha uylarni ko‘rish <ArrowRight /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {properties.map((property) => <PropertyCard key={property.id} {...property} />)}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
