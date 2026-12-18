import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const properties = [
  {
    id: 1,
    image: property1,
    title: "Zamonaviy studiya kvartira",
    location: "Toshkent, Chilonzor tumani",
    price: "$450",
    beds: 1,
    baths: 1,
    area: 45,
    featured: true,
  },
  {
    id: 2,
    image: property2,
    title: "Hashamatli penthouse",
    location: "Toshkent, Mirzo Ulug'bek",
    price: "$1,200",
    beds: 3,
    baths: 2,
    area: 150,
    featured: true,
  },
  {
    id: 3,
    image: property3,
    title: "Oilaviy hovli",
    location: "Samarqand shahri",
    price: "$800",
    beds: 4,
    baths: 3,
    area: 220,
    featured: false,
  },
  {
    id: 4,
    image: property4,
    title: "Industrial loft",
    location: "Toshkent, Yakkasaroy",
    price: "$650",
    beds: 2,
    baths: 1,
    area: 85,
    featured: false,
  },
];

const FeaturedProperties = () => {
  return (
    <section id="mulklar" className="py-16 md:py-20 bg-background">
      <div className="page-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="section-label">
              SIZ UCHUN TANLANGAN
            </span>
            <h2 className="section-title">
              Uyga qaytish yoqimli bo‘lsin.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg text-sm leading-6">
              Bizning tanlangan eng yaxshi mulklarimizni ko'rib chiqing. 
              Har bir uy sifat va qulaylik uchun tanlangan.
            </p>
          </div>
          <Button variant="outline" className="gap-2 rounded-full self-start md:self-auto" onClick={() => document.getElementById("mulklar")?.scrollIntoView()}>
            Barchasini ko'rish
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {properties.map((property, index) => (
            <div
              key={property.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
