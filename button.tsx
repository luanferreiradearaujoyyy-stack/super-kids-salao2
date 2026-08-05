import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-display font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/40 disabled:pointer-events-none disabled:opacity-50 active:translate-y-0.5",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-red text-white shadow-[0_6px_0_0_#B8241C] hover:brightness-105 hover:-translate-y-0.5",
        secondary:
          "bg-white text-brand-blue-dark border-2 border-brand-blue shadow-[0_6px_0_0_#BFE6FF] hover:bg-brand-blue-light hover:-translate-y-0.5",
        whatsapp:
          "bg-[#25D366] text-white shadow-[0_6px_0_0_#1AA34C] hover:brightness-105 hover:-translate-y-0.5",
        yellow:
          "bg-brand-yellow text-brand-ink shadow-[0_6px_0_0_#C99A00] hover:brightness-105 hover:-translate-y-0.5",
        ghost: "bg-transparent text-brand-ink hover:bg-brand-blue-light",
      },
      size: {
        default: "h-14 px-7 text-base",
        lg: "h-16 px-9 text-lg",
        sm: "h-11 px-5 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
