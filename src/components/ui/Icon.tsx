import { cn } from "@/lib/utils";

interface IconProps {
  name: string;
  className?: string;
}

/** Material Symbols Outlined glyph (decorative by default, like the Stitch markup). */
export function Icon({ name, className }: IconProps) {
  return (
    <span className={cn("material-symbols-outlined", className)} aria-hidden="true">
      {name}
    </span>
  );
}
