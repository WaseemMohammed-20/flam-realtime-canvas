import { motion, type HTMLMotionProps } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

interface GlassPanelProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

export const GlassPanel = ({ children, className = "", ...props }: GlassPanelProps) => {
  return (
    <div
      className={`rounded-[20px] border border-white/10 bg-slate-900/70 shadow-[0_20px_60px_rgba(2,8,23,0.45)] backdrop-blur-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

interface ActionButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  active?: boolean;
  tone?: "default" | "primary" | "success" | "danger" | "ghost";
  className?: string;
}

export const ActionButton = ({
  children,
  active = false,
  tone = "default",
  className = "",
  ...props
}: ActionButtonProps) => {
  const toneClasses = {
    default: "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white",
    primary: "bg-blue-600 text-white shadow-[0_10px_30px_rgba(59,130,246,0.35)] hover:bg-blue-500",
    success: "bg-emerald-600 text-white shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:bg-emerald-500",
    danger: "bg-rose-600 text-white hover:bg-rose-500",
    ghost: "bg-transparent text-slate-300 hover:bg-white/10 hover:text-white",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-transparent px-3 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
        active ? "bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/40" : toneClasses[tone]
      } ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
