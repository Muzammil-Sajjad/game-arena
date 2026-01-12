import { usePlayers, useCreatePartnerRequest } from "@/hooks/use-players";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, UserPlus, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function FindPartners() {
  const { data: players, isLoading } = usePlayers();
  const [search, setSearch] = useState("");
  const createRequest = useCreatePartnerRequest();
  const { toast } = useToast();
  const [sentRequests, setSentRequests] = useState<number[]>([]);

  const handleConnect = async (playerId: number) => {
    // In a real app, senderId comes from auth
    const MOCK_SENDER_ID = 1;

    try {
      await createRequest.mutateAsync({
        senderId: MOCK_SENDER_ID,
        receiverId: playerId,
        message: "Hey! Let's play sometime.",
        status: "pending"
      });
      
      setSentRequests(prev => [...prev, playerId]);
      toast({
        title: "Request Sent",
        description: "Your partner request has been sent successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send request.",
        variant: "destructive"
      });
    }
  };

  const filteredPlayers = players?.filter(player => 
    player.name.toLowerCase().includes(search.toLowerCase()) ||
    player.sport.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <Navigation />
      
      <div className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Find Sports Partners
            </h1>
            <p className="text-muted-foreground text-lg">
              Don't play alone. Connect with local players for your next match.
            </p>
          </div>

          <div className="relative max-w-md mx-auto mb-12">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by name or sport..." 
              className="pl-10 h-12 rounded-full border-border bg-white shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {isLoading ? (
             <div className="text-center py-12">Loading players...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlayers?.map((player) => (
                <Card key={player.id} className="p-6 rounded-2xl border-border/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                       <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl overflow-hidden">
                         {player.avatar ? (
                           <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                         ) : (
                           player.name.charAt(0)
                         )}
                       </div>
                       <div>
                         <h3 className="font-bold text-lg text-secondary">{player.name}</h3>
                         <div className="flex items-center gap-1 text-xs text-muted-foreground">
                           <MapPin className="h-3 w-3" /> {player.location || "Local"}
                         </div>
                       </div>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                      {player.sport}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="bg-muted/30 p-3 rounded-lg text-sm">
                      <span className="font-semibold text-secondary">Availability:</span>
                      <span className="text-muted-foreground ml-2">{player.availability || "Flexible"}</span>
                    </div>
                  </div>

                  <Button 
                    className={`w-full font-bold ${sentRequests.includes(player.id) ? "bg-green-600 hover:bg-green-700" : "bg-secondary hover:bg-secondary/90"}`}
                    onClick={() => handleConnect(player.id)}
                    disabled={sentRequests.includes(player.id) || createRequest.isPending}
                  >
                    {sentRequests.includes(player.id) ? (
                      <>
                        <Check className="mr-2 h-4 w-4" /> Request Sent
                      </>
                    ) : (
                      <>
                        <UserPlus className="mr-2 h-4 w-4" /> Connect
                      </>
                    )}
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
