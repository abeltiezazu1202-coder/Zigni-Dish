import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { useLikes, useIncrementLike } from "@/hooks/use-likes";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function LikeButton() {
  const { data, isLoading } = useLikes();
  const mutation = useIncrementLike();
  const [clicked, setClicked] = useState(false);

  const handleLike = () => {
    setClicked(true);
    mutation.mutate();
    setTimeout(() => setClicked(false), 500);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.button
        onClick={handleLike}
        disabled={isLoading || mutation.isPending}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        className={cn(
          "relative group flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-xl shadow-primary/10 border-2 transition-colors duration-300",
          clicked ? "border-primary bg-primary/5" : "border-transparent hover:border-primary/30"
        )}
      >
        <AnimatePresence>
          {clicked && (
            <motion.div
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 rounded-full bg-primary/20"
            />
          )}
        </AnimatePresence>
        
        <Heart 
          className={cn(
            "w-8 h-8 transition-all duration-300",
            clicked ? "fill-primary text-primary scale-110" : "text-primary/80 fill-transparent group-hover:text-primary"
          )} 
        />
      </motion.button>
      
      <div className="text-center">
        <span className="block text-2xl font-display font-bold text-foreground">
          {isLoading ? "-" : data?.count}
        </span>
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
          People love this
        </span>
      </div>
    </div>
  );
}
