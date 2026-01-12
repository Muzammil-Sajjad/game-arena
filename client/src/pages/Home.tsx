import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Search, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useState, useEffect } from "react";
import heroVideo from "@assets/generated_videos/background_video_for_sports_venue_booking_site.mp4";

export default function Home() {
  const sports = ["Badminton", "Futsal", "Squash", "Table Tennis", "Cricket"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % sports.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full">
           <video 
             autoPlay 
             loop 
             muted 
             playsInline 
             className="w-full h-full object-cover"
           >
             <source src={heroVideo} type="video/mp4" />
           </video>
           {/* Dark Overlay for text visibility */}
           <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side: Text */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 text-sm font-semibold mb-6 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Live Availability
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-white leading-[1.1] mb-6 drop-shadow-lg">
                Game on. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">
                  Book now.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg leading-relaxed drop-shadow-md">
                Discover top-rated indoor sports venues, book slots instantly, and find players near you. Your game starts here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/venues">
                  <Button size="lg" className="h-14 px-8 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-lg shadow-primary/20 transition-all hover:scale-105">
                    Find Venues
                    <Search className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/partners">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base font-bold text-white border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm hover:border-white transition-all hover:scale-105">
                    Find Players
                    <Users className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            {/* Right Side: Animated Text */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:flex flex-col items-center justify-center"
            >
              <h2 className="text-5xl lg:text-7xl font-display font-bold text-white text-center drop-shadow-2xl">
                Let's Play
                <div className="h-24 overflow-hidden relative mt-2 flex justify-center items-center">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={index}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -50, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "backOut" }}
                            className="block text-primary"
                        >
                            {sports[index]}
                        </motion.span>
                    </AnimatePresence>
                </div>
              </h2>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">Why choose AreenaHub?</h2>
            <p className="text-muted-foreground">We make it effortless to organize your next game, so you can focus on playing.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Search, 
                title: "Search & Discover", 
                desc: "Filter by location, sport, and amenities to find the perfect court." 
              },
              { 
                icon: Calendar, 
                title: "Instant Booking", 
                desc: "Real-time availability means you lock your slot instantly. No phone calls." 
              },
              { 
                icon: Users, 
                title: "Community", 
                desc: "Short a player? Browse our player directory to fill your squad." 
              }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-card border border-border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display text-card-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-primary px-8 py-16 md:px-16 md:py-20 text-center">
            {/* Background pattern/image overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6">
                Ready to sweat?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10">
                Join thousands of sports enthusiasts booking their favorite venues every day.
              </p>
              <Link href="/venues">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-bold h-14 px-8 text-lg rounded-xl shadow-lg transition-transform hover:scale-105">
                  Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
