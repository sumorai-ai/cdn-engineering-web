import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-blue-500 text-white rounded-radius-md hover:bg-blue-600 hover:shadow-sm active:scale-[0.98]",
        primaryLg:
          "bg-blue-500 text-white rounded-radius-md hover:bg-blue-600 hover:shadow-sm active:scale-[0.98] min-w-[200px]",
        secondary:
          "bg-transparent text-white border border-white/40 rounded-radius-md hover:bg-white/[0.08] hover:border-white/70 active:bg-white/[0.04]",
        ghost:
          "bg-transparent text-blue-500 rounded-radius-md hover:bg-blue-100 hover:text-blue-600",
        nav: "bg-navy text-white rounded-radius-md hover:bg-navy-800 hover:shadow-xs active:scale-[0.98]",
      },
      size: {
        default: "h-12 px-6 text-[15px]",
        lg: "h-[52px] px-7 text-[17px]",
        sm: "h-11 px-5 text-[15px]",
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
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
