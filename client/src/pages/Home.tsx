import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { LikeButton } from "@/components/LikeButton";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ExternalLink } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

const slideshowImages = [
  { src: "/images/zigni-side-1.jpg", alt: "Zigni Side View 1" },
  { src: "/images/zigni-side-2.jpg", alt: "Zigni Side View 2" },
  { src: "/images/zigni-serving.jpg", alt: "Zigni Serving" },
  { src: "/images/zigni-pan.jpg", alt: "Zigni in Pan" },
  { src: "/images/zigni-close.jpg", alt: "Zigni Close Up" },
  { src: "/images/berbere.jpg", alt: "Berbere Spice" },
  { src: "/images/cooking-duo.jpg", alt: "Cooking Zigni" },
];

const culturalLinks = [
  { title: "Eritrean Coffee Ceremony", url: "https://en.wikipedia.org/wiki/Coffee_ceremony" },
  { title: "Injera: The Soul of the Plate", url: "https://en.wikipedia.org/wiki/Injera" },
  { title: "Eritrean Traditional Clothing (Zuria)", url: "https://en.wikipedia.org/wiki/Eritrean_clothing" },
  { title: "Berbere: The Spice of Life", url: "https://en.wikipedia.org/wiki/Berbere" },
  { title: "History of Eritrean Cuisine", url: "https://www.worldfoodwine.com/eritrean-cuisine" },
];

export default function Home() {
  const [isTipModalOpen, setIsTipModalOpen] = useState(false);
  const [isRestaurantModalOpen, setIsRestaurantModalOpen] = useState(false);
  const [api, setApi] = useState<CarouselApi>();

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20 pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold tracking-wide uppercase">
                Eritrean Cuisine
              </span>
              <h2 
                className="font-bold text-foreground leading-[1.1]"
                style={{ fontFamily: "'Georgia', serif", fontSize: "40px" }}
              >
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
              
              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-lg">Why I love it</h3>
                  <p className="text-sm text-muted-foreground">
                    The combination of the spicy heat from the stew and the sour, spongey texture of the injera creates a flavor profile you simply can't find anywhere else.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center sm:justify-start gap-4">
                  <Dialog open={isTipModalOpen} onOpenChange={setIsTipModalOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full sm:w-auto"
                        data-testid="button-secret-tip"
                      >
                        Secret Cooking Tip
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-display">Chef's Secret</DialogTitle>
                        <DialogDescription className="text-lg pt-4 leading-relaxed">
                          Fun Fact: Zigni tastes even better the next day! The spices have more time to meld with the beef, creating a deeper and more complex flavor profile. Always make a little extra!
                        </DialogDescription>
                      </DialogHeader>
                    </DialogContent>
                  </Dialog>

                  <Dialog open={isRestaurantModalOpen} onOpenChange={setIsRestaurantModalOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="default" 
                        className="w-full sm:w-auto"
                        data-testid="button-restaurant-info"
                      >
                        Where to Eat
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-display">Dining Out</DialogTitle>
                        <DialogDescription className="text-lg pt-4 space-y-4">
                          <p>
                            You can find authentic Zigni at Eritrean and Ethiopian restaurants. It's often listed as the star of the menu!
                          </p>
                          <p>
                            While many people order meat platters, you can always request just Zigni with plenty of extra Injera. It's the ultimate comfort food.
                          </p>
                          <div className="grid grid-cols-2 gap-4 mt-6">
                            <img 
                              src="/images/restaurant-dining.webp" 
                              alt="Eritrean Restaurant Interior" 
                              className="rounded-xl object-cover h-40 w-full"
                            />
                            <img 
                              src="/images/food-platter.jpg" 
                              alt="Eritrean Food Platter" 
                              className="rounded-xl object-cover h-40 w-full"
                            />
                          </div>
                        </DialogDescription>
                      </DialogHeader>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>

            {/* Recipe Section */}
            <div className="pt-12 space-y-6">
              <h3 className="text-3xl font-display font-bold">The Recipe</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="ingredients">
                  <AccordionTrigger className="text-xl font-display">Ingredients</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Beef (cubed)</li>
                      <li>Onions (lots of them, finely chopped)</li>
                      <li>Berbere spice blend</li>
                      <li>Niter Kibbeh (spiced clarified butter)</li>
                      <li>Garlic & Ginger (freshly minced)</li>
                      <li>Tomato paste</li>
                      <li>Water or beef stock</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="steps">
                  <AccordionTrigger className="text-xl font-display">Cooking Steps</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-6">
                      <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
                        <li>Sauté onions in a heavy-bottomed pot without oil until they release moisture and turn soft.</li>
                        <li>Add Niter Kibbeh and Berbere spice. Sauté until the aroma fills the room and the color deepens.</li>
                        <li>Add the cubed beef. Brown it well on all sides, allowing the spices to coat every piece.</li>
                        <li>Stir in tomato paste, garlic, and ginger. Add a splash of water if needed to prevent sticking.</li>
                        <li>Cover and simmer on low heat for 1.5 to 2 hours. The meat should be melt-in-your-mouth tender.</li>
                        <li>Serve hot, spread generously over fresh, tangy Injera. Eat with your hands!</li>
                      </ol>
                      
                      <div className="pt-6 border-t border-border/50 space-y-4">
                        <h4 className="font-display font-semibold text-lg">Watch and Learn</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <a 
                            href="https://www.youtube.com/watch?v=02f9Uo18fDk" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors border border-primary/10 group"
                          >
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                              <ExternalLink className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">Authentic Zigni Recipe</p>
                              <p className="text-xs text-muted-foreground">Video Guide 1</p>
                            </div>
                          </a>
                          <a 
                            href="https://www.youtube.com/watch?v=N4lB2W2oU_k" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors border border-primary/10 group"
                          >
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                              <ExternalLink className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">Spicy Beef Stew (Zigni)</p>
                              <p className="text-xs text-muted-foreground">Video Guide 2</p>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </motion.div>

          {/* Slideshow Content */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative mx-auto lg:mx-0 max-w-[450px]"
            >
              <Carousel 
                className="w-full"
                setApi={setApi}
                plugins={[
                  Autoplay({
                    delay: 4000,
                  }),
                ]}
                opts={{
                  align: "start",
                  loop: true,
                }}
              >
                <CarouselContent>
                  {slideshowImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="p-1">
                        <Card className="border-none bg-transparent">
                          <CardContent className="flex aspect-[4/5] items-center justify-center p-0 relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20">
                            <img 
                              src={image.src} 
                              alt={image.alt}
                              className="w-full h-full object-cover"
                            />
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="flex justify-center gap-4 mt-8">
                  <CarouselPrevious className="static translate-y-0" />
                  <CarouselNext className="static translate-y-0" />
                </div>
              </Carousel>

              {/* Decorative elements */}
              <div className="absolute -z-10 -bottom-12 -right-12 w-64 h-64 bg-accent/30 rounded-full blur-3xl opacity-50" />
              <div className="absolute -z-10 -top-12 -left-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50" />
            </motion.div>

            {/* Cultural Links Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6 bg-accent/5 p-8 rounded-[2rem] border border-border/50 max-w-[450px] mx-auto lg:mx-0"
            >
              <h3 className="text-2xl font-display font-bold">Cultural Traditions</h3>
              <div className="space-y-4">
                {culturalLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-background hover:bg-accent/10 transition-colors border border-border group"
                    data-testid={`link-cultural-${index}`}
                  >
                    <span className="font-medium">{link.title}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </main>

      <footer className="py-8 text-center text-muted-foreground text-sm border-t border-border/40 bg-background/50">
        <p>created by Abiel Tiezazu Berhe 2026</p>
      </footer>
    </div>
  );
}
