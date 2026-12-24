import * as React from "react";
import { cn } from "@/lib/utils";

export type IconMotion = "float" | "pulse" | "bounce" | "wiggle" | "glow" | "none";

interface AnimatedFeatureIconProps {
  children: React.ReactNode;
  motion?: IconMotion;
  tone?: "orange" | "green" | "blue" | "amber" | "rose" | "neutral";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<AnimatedFeatureIconProps["tone"]>, string> = {
  orange: "bg-brand-orange-soft text-brand-orange-strong dark:bg-accent/15 dark:text-accent border-brand-orange/20 dark:border-accent/25",
  green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/25",
  blue: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300 border-sky-200/80 dark:border-sky-500/25",
  amber: "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/25",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/25",
  neutral: "bg-surface-muted text-text-primary border-border",
};

const SIZE_CLASSES: Record<NonNullable<AnimatedFeatureIconProps["size"]>, string> = {
  sm: "h-9 w-9 rounded-xl",
  md: "h-11 w-11 rounded-xl",
  lg: "h-13 w-13 rounded-2xl",
};

const MOTION_CLASSES: Record<IconMotion, string> = {
  float: "icon-motion-float",
  pulse: "icon-motion-pulse",
  bounce: "icon-motion-bounce",
  wiggle: "icon-motion-wiggle",
  glow: "icon-motion-glow",
  none: "",
};

/**
 * Tactile, lightweight CSS-animated icon container.
 * Uses GPU-only transform/opacity animations and respects prefers-reduced-motion.
 */
export function AnimatedFeatureIcon({
  children,
  motion = "float",
  tone = "orange",
  size = "md",
  className,
}: AnimatedFeatureIconProps) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center border shrink-0 transition-transform duration-200 group-hover:scale-110",
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        MOTION_CLASSES[motion],
        className
      )}
    >
      {children}
    </div>
  );
}
