"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  icon?: ReactNode;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  type?: never;
  onClick?: () => void;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brown text-white shadow-lg shadow-brown/20 hover:bg-dark focus-visible:bg-dark",
  secondary:
    "bg-white text-brown border-2 border-brown/15 shadow-sm hover:border-brown/40 hover:bg-pink-light",
  ghost: "bg-pink text-brown hover:bg-pink/80",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-semibold font-body transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

/**
 * Shared CTA button used across the site. Renders as a Next.js `Link`
 * when `href` is provided, otherwise as a native `<button>`. Tap/hover
 * micro-animations are handled by Framer Motion.
 */
export default function Button(props: ButtonProps) {
  const { children, variant = "primary", className = "", icon } = props;
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-block"
      >
        <Link href={props.href} onClick={props.onClick} className={classes}>
          {children}
          {icon}
        </Link>
      </motion.div>
    );
  }

  const { type = "button", onClick, disabled } = props as ButtonAsButton;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={classes}
    >
      {children}
      {icon}
    </motion.button>
  );
}
