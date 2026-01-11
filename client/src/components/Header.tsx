import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";

export function Header() {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full py-8 md:py-12 px-6 flex justify-center border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-full bg-primary/10 text-primary">
          <UtensilsCrossed size={24} />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          MyFavoriteFood
        </h1>
      </div>
    </motion.header>
  );
}
