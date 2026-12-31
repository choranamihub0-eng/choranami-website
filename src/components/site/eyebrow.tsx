import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function Eyebrow({ children, className, dark = false }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-block font-heading text-sm font-semibold uppercase tracking-widest",
        dark ? "text-golden-yellow" : "text-antique-gold",
        className,
      )}
    >
      {children}
    </span>
  );
}
