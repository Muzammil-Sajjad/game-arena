import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Search, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Live Availability
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-secondary leading-[1.1] mb-6">
                Game on. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                  Book now.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Discover top-rated indoor sports venues, book slots instantly, and find players near you. Your game starts here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/venues">
                  <Button size="lg" className="h-14 px-8 text-base bg-secondary hover:bg-secondary/90 shadow-xl shadow-secondary/20">
                    Find Venues
                    <Search className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/partners">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base border-2 hover:bg-secondary/5">
                    Find Players
                    <Users className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-secondary/20 border border-white/20">
                 {/* Hero Image: Action shot of indoor badminton/futsal */}
                <img 
                  src="https://images.unsplash.com/photo-1626224583764-847890e0e99b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Indoor Sports" 
                  className="w-full h-auto object-cover"
                />
                
                {/* Floating Cards for effect */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-border animate-bounce duration-[3000ms]">
                   <div className="flex items-center gap-3">
                     <div className="bg-green-100 p-2 rounded-full">
                       <Calendar className="h-5 w-5 text-green-600" />
                     </div>
                     <div>
                       <p className="text-xs text-muted-foreground font-semibold uppercase">Just Booked</p>
                       <p className="font-bold text-secondary">Badminton Court 2</p>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold text-secondary mb-4">Why choose AreenaHub?</h2>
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
              <div key={idx} className="p-8 rounded-2xl bg-muted/30 border border-border/50 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display text-secondary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-secondary px-8 py-16 md:px-16 md:py-20 text-center">
            {/* Background pattern/image overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
                Ready to sweat?
              </h2>
              <p className="text-gray-300 text-lg mb-10">
                Join thousands of sports enthusiasts booking their favorite venues every day.
              </p>
              <Link href="/venues">
                <Button size="lg" className="bg-primary text-secondary hover:bg-primary/90 font-bold h-14 px-8 text-lg rounded-xl shadow-lg shadow-primary/20">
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
