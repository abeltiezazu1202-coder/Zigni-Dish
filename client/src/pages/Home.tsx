import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { LikeButton } from "@/components/LikeButton";
import zigniImage from "@assets/stock_images/zigni_eritrean_spicy_994c2a4f.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1 space-y-8"
          >
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold tracking-wide uppercase">
                Eritrean Cuisine
              </span>
              <h2 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-[1.1]">
                Zigni & <br/>
                <span className="text-primary italic">Injera</span>
              </h2>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              A rich, spicy beef stew that is the heart of Eritrean culinary tradition. 
              Slow-cooked with berbere spices, garlic, and onions until the meat is incredibly tender, 
              served atop the tangy, fermented flatbread known as injera.
            </p>

            <div className="pt-8 flex flex-col sm:flex-row items-center sm:items-start gap-8 border-t border-border">
              <LikeButton />
              
              <div className="flex-1 space-y-2 text-center sm:text-left">
                <h3 className="font-display font-semibold text-lg">Why I love it</h3>
                <p className="text-sm text-muted-foreground">
                  The combination of the spicy heat from the stew and the sour, spongey texture of the injera creates a flavor profile you simply can't find anywhere else. It's not just food; it's an experience meant to be shared.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] md:aspect-square w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <img 
                src={zigniImage} 
                alt="Zigni Eritrean spicy beef stew with injera bread" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              <div className="absolute bottom-8 left-8 right-8 z-20 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-display text-3xl font-medium mb-2">The Perfect Bite</p>
                <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  Tearing off a piece of injera to scoop up the stew is the only way to eat it.
                </p>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-12 -right-12 w-64 h-64 bg-accent/30 rounded-full blur-3xl opacity-50" />
            <div className="absolute -z-10 -top-12 -left-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50" />
          </motion.div>

        </div>
      </main>

      <footer className="py-8 text-center text-muted-foreground text-sm border-t border-border/40 bg-background/50">
        <p>© {new Date().getFullYear()} MyFavoriteFood. Celebrating Eritrean flavors.</p>
      </footer>
    </div>
  );
}
