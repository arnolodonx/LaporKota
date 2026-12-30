import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-hijau-rambu text-white border border-hijau-rambu shadow-[0_1px_2px_rgba(6,95,70,0.2)] hover:bg-hijau-rambu-hover hover:border-hijau-rambu-hover disabled:opacity-60",
  secondary:
    "bg-kertas text-aspal border border-border-input shadow-[0_1px_2px_rgba(20,28,31,0.04)] hover:bg-permukaan hover:border-tiang disabled:opacity-60",
  danger:
    "bg-merah-rambu text-white border border-merah-rambu shadow-[0_1px_2px_rgba(185,28,28,0.2)] hover:bg-red-800 disabled:opacity-60",
  ghost:
    "bg-transparent text-batu border border-transparent hover:bg-permukaan hover:text-aspal disabled:opacity-60",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[38px] px-3.5 py-2 text-sm",
  md: "min-h-[44px] px-4.5 py-2.5 text-[15px]",
  lg: "min-h-[50px] px-6 py-3 text-base",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  className = "",
  size: ButtonSize = "md"
): string {
  return [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[8px] font-semibold leading-none",
    "transition-all duration-150 ease-out active:scale-[0.985]",
    "cursor-pointer disabled:cursor-not-allowed disabled:active:scale-100",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    isLoading = false,
    loadingText,
    disabled,
    className = "",
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={getButtonClasses(variant, className, size)}
      {...rest}
    >
      {isLoading && loadingText ? loadingText : children}
    </button>
  );
});
