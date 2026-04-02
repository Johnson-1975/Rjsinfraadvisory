"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { HTMLMotionProps, MotionValue } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  magnetic?: boolean;
} & Omit<HTMLMotionProps<"button">, "children">;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "button-primary",
  secondary: "button-secondary"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-5 text-xs",
  md: "h-11 px-7 text-sm",
  lg: "h-13 px-9 text-base"
};

function usePercentOffset(value: MotionValue<number>) {
  return useTransform(value, (current) => `${current}%`);
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  magnetic = true,
  ...props
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springConfig = { stiffness: 180, damping: 18, mass: 0.35 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);
  const glowXSpring = useSpring(glowX, { stiffness: 220, damping: 26, mass: 0.45 });
  const glowYSpring = useSpring(glowY, { stiffness: 220, damping: 26, mass: 0.45 });

  const glowLeft = usePercentOffset(glowXSpring);
  const glowTop = usePercentOffset(glowYSpring);
  const rotateX = useTransform(mouseY, [-10, 10], [2, -2]);
  const rotateY = useTransform(mouseX, [-10, 10], [-2, 2]);

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current || !magnetic) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.35);
    y.set((e.clientY - centerY) * 0.35);
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    glowX.set(50);
    glowY.set(50);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: mouseX,
        y: mouseY,
        rotateX: magnetic ? rotateX : 0,
        rotateY: magnetic ? rotateY : 0,
        transformStyle: "preserve-3d"
      }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative flex items-center justify-center gap-2 rounded-full font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60 disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      <motion.span
        className="relative z-10 flex items-center gap-2"
        style={{ transform: "translateZ(18px)" }}
      >
        {leftIcon ? <span className="inline-flex">{leftIcon}</span> : null}
        <span>{children}</span>
        {isLoading ? (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : rightIcon ? (
          <span className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        ) : null}
      </motion.span>

      {variant === "primary" && (
        <div className="absolute inset-0 z-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100">
          <motion.div
            className="absolute h-28 w-28 blur-2xl"
            style={{
              background:
                "radial-gradient(circle at center, rgba(255, 255, 255, 0.26), rgba(220, 255, 79, 0.18) 32%, transparent 64%)",
              left: glowLeft,
              top: glowTop,
              x: "-50%",
              y: "-50%"
            }}
          />
        </div>
      )}
    </motion.button>
  );
}
