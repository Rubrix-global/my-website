import { motion } from "motion/react";
import { cn } from "../lib/utils";
import logoUrl from "../../logo.png";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.div 
        className="relative h-20 w-20 overflow-hidden"
        whileHover={{ scale: 1.05 }}
      >
        <img 
          src={logoUrl}
          alt="Rubrix Global Logo" 
          className="w-full h-full object-contain"
        />
      </motion.div>
      {showText && (
        <span className="font-display text-3xl sm:text-4xl font-bold tracking-[0.08em] text-rubrix-brand-navy dark:text-white">
          RUBRI
          <span className="bg-gradient-to-br from-rubrix-blue via-rubrix-purple to-rubrix-orange bg-clip-text text-transparent">
            X
          </span>
        </span>
      )}
    </div>
  );
}
