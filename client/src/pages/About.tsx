import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CheckCircle, Trophy, Users, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Header */}
        <section className="bg-secondary text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">About AreenaHub</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              We're on a mission to make sports accessible, organized, and fun for everyone.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid md:grid-cols-2 gap-12 items-center">
               <div>
                 <h2 className="text-3xl font-display font-bold text-secondary mb-6">Our Story</h2>
                 <p className="text-muted-foreground mb-4 leading-relaxed">
                   AreenaHub started with a simple frustration: trying to book a badminton court on a Friday night. Phone calls, busy signals, and cash-only payments made the process a hassle.
                 </p>
                 <p className="text-muted-foreground mb-4 leading-relaxed">
                   We built AreenaHub to bridge the gap between venue owners and sports enthusiasts. Today, we're the leading platform for indoor sports bookings, helping thousands of players stay active and connected.
                 </p>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg mt-8" alt="Team Sports" />
                 <img src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg" alt="Badminton Court" />
               </div>
             </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-display font-bold text-secondary text-center mb-12">Our Core Values</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Trophy, title: "Excellence", desc: "We strive to provide the best booking experience possible." },
                { icon: Users, title: "Community", desc: "Sports bring people together. We foster connections." },
                { icon: Heart, title: "Passion", desc: "We love sports as much as you do." }
              ].map((val, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 text-center">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <val.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">{val.title}</h3>
                  <p className="text-muted-foreground">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
