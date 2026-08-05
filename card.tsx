import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl2 bg-white border-2 border-brand-blue/10 shadow-card",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

export { Card };
