import { MapPin, Star, Clock } from "lucide-react";
import { Link } from "wouter";
import { type Venue } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface VenueCardProps {
  venue: Venue;
}

export function VenueCard({ venue }: VenueCardProps) {
  // Use first image or fallback
  const bgImage = venue.images && venue.images.length > 0 
    ? venue.images[0] 
    : "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=800"; // Tennis/Badminton court

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        {/* Descriptive alt text for accessibility */}
        {/* stock image of sports court */}
        <img 
          src={bgImage} 
          alt={venue.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-secondary shadow-sm">
          <Star className="h-3 w-3 fill-accent text-accent" />
          {venue.rating || "New"}
        </div>
        <div className="absolute top-4 left-4 bg-secondary/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
          {venue.sportType}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-display font-bold text-lg text-secondary mb-2 group-hover:text-primary transition-colors">
          {venue.name}
        </h3>
        
        <div className="flex items-start gap-2 text-muted-foreground text-sm mb-4">
          <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
          <span className="line-clamp-2">{venue.location}</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground text-xs mb-6">
          <Clock className="h-3 w-3" />
          <span>{venue.openingTime} - {venue.closingTime}</span>
        </div>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
          <div>
            <span className="text-secondary font-bold text-lg">${venue.pricePerSlot}</span>
            <span className="text-muted-foreground text-xs">/slot</span>
          </div>
          <Link href={`/venues/${venue.id}`}>
            <Button size="sm" className="rounded-lg font-medium hover:translate-x-0.5 transition-transform">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
