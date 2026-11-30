import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "dark";
type ButtonSize = "md" | "sm";

interface SharedProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type InkButtonProps = LinkButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-[#E60039] text-white hover:bg-[#cf0033]",
  secondary: "bg-white text-[#111111] hover:bg-[#EFECE4]",
  dark: "bg-[#111111] text-white hover:bg-[#262626]",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-sm",
  sm: "px-4 py-2 text-xs",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 border-2 border-[#111111] font-mono font-bold uppercase tracking-wider shadow-[4px_4px_0_#111111] transition-[transform,box-shadow,background-color] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60039] motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0";

/**
 * Tactile ink-bordered button with hard offset shadow physics.
 */
export function InkButton(props: InkButtonProps) {
  if ("href" in props && props.href !== undefined) {
    const {
      href,
      external,
      variant = "primary",
      size = "md",
      className = "",
      children,
      ...anchorProps
    } = props;
    const composed = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={composed}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={composed} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    type = "button",
    ...buttonProps
  } = props;
  const composed = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  return (
    <button type={type} className={composed} {...buttonProps}>
      {children}
    </button>
  );
}
