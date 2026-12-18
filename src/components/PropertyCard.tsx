import { Heart, MapPin, Bed, Bath, Maximize } from "lucide-react";
import { useState } from "react";

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: number;
  featured?: boolean;
}

const PropertyCard = ({
  image,
  title,
  location,
  price,
  beds,
  baths,
  area,
  featured = false,
}: PropertyCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group listing-card">
      {/* Image Container */}
      <div className="relative property-image overflow-hidden">
        <img
          src={image}
          loading="lazy"
          decoding="async"
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {featured && (
            <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
              Premium
            </span>
          )}
        </div>
        
        {/* Like Button */}
        <button
          aria-label={`${title}: ${isLiked ? "saralanganlardan olib tashlash" : "saralanganlarga qo‘shish"}`}
          aria-pressed={isLiked}
          onClick={() => setIsLiked(!isLiked)}
          className={`absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
            isLiked
              ? "bg-primary text-primary-foreground"
              : "bg-card/80 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
        </button>
        
        {/* Price */}
        <div className="absolute bottom-3 left-3">
          <p className="text-xl font-bold text-scene-foreground bg-scene/80 backdrop-blur-sm px-3 py-1 rounded-lg">
            {price}
            <span className="text-sm font-normal opacity-80">/oy</span>
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center gap-1 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-3 flex-wrap pt-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Bed className="w-4 h-4" />
            <span className="text-xs">{beds} xona</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Bath className="w-4 h-4" />
            <span className="text-xs">{baths} hammom</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Maximize className="w-4 h-4" />
            <span className="text-xs">{area} m²</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
