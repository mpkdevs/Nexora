import type { ReactNode } from "react";

interface GlassCardProps {
  className?: string;
  children: ReactNode;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div className={`glass-panel ${className}`.trim()}>
      {children}
    </div>
  );
}
