import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import heroImage from "@/assets/hero-apartment.jpg";

export interface Property {
  id: number;
  image: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: number;
  featured: boolean;
}

export const properties: Property[] = [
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

export const propertyGalleries: Record<number, string[]> = {
  1: [property1, heroImage, property2],
  2: [property2, heroImage, property1],
  3: [property3, property1, heroImage],
  4: [property4, property1, property2],
};

export const propertyMeta: Record<number, {
  type: string;
  deal: string;
  numericPrice: number;
  badge?: "Yangi" | "Narx tushdi";
  district: string;
  description: string;
  addedAt: number;
  popularity: number;
  mapPosition: { left: string; top: string };
}> = {
  1: {
    type: "studio",
    deal: "rent",
    numericPrice: 450,
    badge: "Yangi",
    district: "Chilonzor",
    description: "Kunduzgi yorug‘likka boy, zamonaviy jihozlangan studiya. Metro, savdo markazlari va kundalik ehtiyoj uchun zarur joylar yaqinda joylashgan.",
    addedAt: 4,
    popularity: 96,
    mapPosition: { left: "28%", top: "62%" },
  },
  2: {
    type: "penthouse",
    deal: "rent",
    numericPrice: 1200,
    district: "Mirzo Ulug‘bek",
    description: "Shahar manzarasi, keng terrace va premium jihozlarga ega penthouse. Xavfsizlik, mashina turargohi va yopiq hovli xizmatlari mavjud.",
    addedAt: 3,
    popularity: 99,
    mapPosition: { left: "68%", top: "28%" },
  },
  3: {
    type: "house",
    deal: "rent",
    numericPrice: 800,
    badge: "Narx tushdi",
    district: "Samarqand",
    description: "Katta oila uchun mo‘ljallangan keng hovli. Yashil hovli, alohida mehmon xonasi va bir nechta yotoqxonalar bilan qulay turar-joy.",
    addedAt: 2,
    popularity: 88,
    mapPosition: { left: "52%", top: "70%" },
  },
  4: {
    type: "apartment",
    deal: "rent",
    numericPrice: 650,
    badge: "Yangi",
    district: "Yakkasaroy",
    description: "Ochiq rejalash va loft uslubini yoqtiradiganlar uchun qulay kvartira. Markaziy ko‘chalar, kafeler va ish markazlariga yaqin.",
    addedAt: 1,
    popularity: 91,
    mapPosition: { left: "46%", top: "44%" },
  },
};

export const getPropertyById = (id: string | null) => {
  const numericId = Number(id);
  return properties.find((property) => property.id === numericId);
};
