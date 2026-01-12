import { useState } from "react";
import { useVenues } from "@/hooks/use-venues";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { VenueCard } from "@/components/VenueCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Venues() {
  const { data: venues, isLoading, error } = useVenues();
  const [search, setSearch] = useState("");
  const [sportFilter, setSportFilter] = useState("all");

  const filteredVenues = venues?.filter(venue => {
    const matchesSearch = venue.name.toLowerCase().includes(search.toLowerCase()) || 
                          venue.location.toLowerCase().includes(search.toLowerCase());
    const matchesSport = sportFilter === "all" || venue.sportType.toLowerCase() === sportFilter.toLowerCase();
    return matchesSearch && matchesSport;
  });

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <Navigation />
      
      <div className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Explore Venues
            </h1>
            <p className="text-muted-foreground">Find the perfect court near you.</p>
          </div>

          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-border mb-8 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-grow w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or location..." 
                className="pl-10 bg-muted/20 border-border/50 focus:bg-white transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div className="flex gap-4 w-full md:w-auto">
              <Select value={sportFilter} onValueChange={setSportFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Sport Type" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sports</SelectItem>
                  <SelectItem value="badminton">Badminton</SelectItem>
                  <SelectItem value="futsal">Futsal</SelectItem>
                  <SelectItem value="tennis">Tennis</SelectItem>
                  <SelectItem value="basketball">Basketball</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center py-20 text-destructive">
              Failed to load venues. Please try again.
            </div>
          ) : filteredVenues?.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-border border-dashed">
              <h3 className="text-lg font-bold text-secondary mb-2">No venues found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
              <Button 
                variant="link" 
                onClick={() => { setSearch(""); setSportFilter("all"); }}
                className="mt-2 text-primary"
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVenues?.map((venue) => (
                <VenueCard key={venue.id} venue={venue} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
