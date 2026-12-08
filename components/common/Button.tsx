import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-700 disabled:bg-ink-300",
  secondary:
    "bg-white text-brand-700 ring-2 ring-brand-300 hover:bg-brand-50 active:bg-brand-100 disabled:text-ink-300 disabled:ring-ink-300",
  ghost: "bg-transparent text-ink-700 hover:bg-sand active:bg-sand",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-6 text-lg font-bold transition disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;
