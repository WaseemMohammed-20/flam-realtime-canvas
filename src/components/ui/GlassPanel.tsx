import { motion, type HTMLMotionProps } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

interface GlassPanelProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

export const GlassPanel = ({ children, className = "", ...props }: GlassPanelProps) => {
  return (
    <div
      className={`rounded-[20px] border border-slate-200 bg-white/90 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur ${className}`}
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
    default: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900",
    primary: "bg-[#2563EB] text-white shadow-[0_10px_25px_rgba(37,99,235,0.2)] hover:bg-[#1D4ED8]",
    success: "bg-[#16A34A] text-white shadow-[0_10px_25px_rgba(22,163,74,0.18)] hover:bg-[#15803D]",
    danger: "bg-[#DC2626] text-white hover:bg-[#B91C1C]",
    ghost: "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-transparent px-3 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 disabled:cursor-not-allowed disabled:opacity-60 ${
        active ? "bg-blue-50 text-[#2563EB] ring-1 ring-blue-200" : toneClasses[tone]
      } ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
