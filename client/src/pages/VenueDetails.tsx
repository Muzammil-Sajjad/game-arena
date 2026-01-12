import { useVenue, useVenueSlots, useCreateBooking } from "@/hooks/use-venues";
import { useParams, Link } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Loader2, MapPin, Clock, DollarSign, ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

export default function VenueDetails() {
  const params = useParams();
  const id = Number(params.id);
  const { data: venue, isLoading: isVenueLoading } = useVenue(id);
  const { data: slots, isLoading: isSlotsLoading } = useVenueSlots(id);
  const createBooking = useCreateBooking();
  const { toast } = useToast();
  
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (isVenueLoading || isSlotsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!venue) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <h2 className="text-2xl font-bold">Venue not found</h2>
        <Link href="/venues"><Button>Go Back</Button></Link>
      </div>
    );
  }

  // Use first image or fallback
  const heroImage = venue.images && venue.images.length > 0 
    ? venue.images[0] 
    : "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=1200";

  const handleBooking = async () => {
    if (!selectedSlot) return;
    
    // In a real app, userId comes from auth context
    const MOCK_USER_ID = 1; 

    try {
      await createBooking.mutateAsync({
        userId: MOCK_USER_ID,
        venueId: venue.id,
        slotId: selectedSlot,
        status: "confirmed"
      });
      
      setIsBookingOpen(false);
      setSelectedSlot(null);
      toast({
        title: "Booking Confirmed!",
        description: "You have successfully booked this slot.",
      });
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: (error as Error).message,
        variant: "destructive"
      });
    }
  };

  const selectedSlotData = slots?.find(s => s.id === selectedSlot);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero Image */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">
        <img src={heroImage} alt={venue.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            <Link href="/venues" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Venues
            </Link>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{venue.name}</h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
               <span className="bg-primary px-3 py-1 rounded-full text-secondary font-bold text-sm">
                 {venue.sportType}
               </span>
               <div className="flex items-center gap-2">
                 <MapPin className="h-4 w-4 text-primary" /> {venue.location}
               </div>
               <div className="flex items-center gap-2">
                 <StarRating rating={venue.rating || 0} />
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-display font-bold text-secondary mb-4">About the Venue</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {venue.description || "No description available for this venue."}
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-display font-bold text-secondary mb-6">Available Slots</h2>
              
              {!slots || slots.length === 0 ? (
                <div className="p-8 border border-dashed border-border rounded-xl text-center text-muted-foreground">
                  No slots available for today.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {slots.map((slot) => (
                    <button
                      key={slot.id}
                      disabled={!slot.isAvailable}
                      onClick={() => {
                        setSelectedSlot(slot.id);
                        setIsBookingOpen(true);
                      }}
                      className={`
                        p-4 rounded-xl border text-left transition-all relative
                        ${!slot.isAvailable 
                          ? "bg-muted text-muted-foreground cursor-not-allowed border-transparent" 
                          : "bg-white hover:border-primary hover:shadow-md cursor-pointer border-border"}
                      `}
                    >
                      <div className="font-bold text-lg mb-1">{slot.startTime}</div>
                      <div className="text-xs text-muted-foreground mb-2">{slot.date}</div>
                      <div className="text-primary font-bold text-sm">${slot.price}</div>
                      
                      {!slot.isAvailable && (
                        <div className="absolute top-2 right-2 text-xs font-bold text-destructive">
                          BOOKED
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-display font-bold text-xl mb-6">Venue Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-secondary">Opening Hours</p>
                    <p className="text-muted-foreground text-sm">{venue.openingTime} - {venue.closingTime}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <DollarSign className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-secondary">Price Range</p>
                    <p className="text-muted-foreground text-sm">${venue.pricePerSlot} per slot</p>
                  </div>
                </div>
                
                <hr className="border-border" />
                
                <div className="bg-muted/30 p-4 rounded-xl text-sm text-muted-foreground">
                  <p>Cancellations must be made at least 24 hours in advance for a full refund.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Booking</DialogTitle>
            <DialogDescription>
              Review your booking details below before confirming.
            </DialogDescription>
          </DialogHeader>
          
          {selectedSlotData && (
            <div className="py-4 space-y-4">
               <div className="bg-muted/30 p-4 rounded-xl space-y-2">
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Venue:</span>
                   <span className="font-semibold">{venue.name}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Date:</span>
                   <span className="font-semibold">{selectedSlotData.date}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Time:</span>
                   <span className="font-semibold">{selectedSlotData.startTime} - {selectedSlotData.endTime}</span>
                 </div>
                 <div className="border-t border-border pt-2 flex justify-between">
                   <span className="text-muted-foreground">Price:</span>
                   <span className="font-bold text-primary text-lg">${selectedSlotData.price}</span>
                 </div>
               </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsBookingOpen(false)}>Cancel</Button>
            <Button onClick={handleBooking} disabled={createBooking.isPending} className="bg-primary text-secondary font-bold">
              {createBooking.isPending ? "Booking..." : "Confirm Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg 
          key={i} 
          className={`h-4 w-4 ${i < rating ? "text-accent fill-accent" : "text-gray-300 fill-gray-300"}`} 
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-medium">{rating}</span>
    </div>
  );
}
