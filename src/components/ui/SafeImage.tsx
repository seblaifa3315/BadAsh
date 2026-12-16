"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Cookie as CookieIcon } from "lucide-react";

type SafeImageProps = Omit<ImageProps, "onError">;

/**
 * Wrapper around next/image that gracefully falls back to a decorative
 * placeholder if the remote image URL ever fails to load (e.g. the
 * external source goes down). Keeps the gallery/hero/about sections from
 * ever showing a broken image icon.
 */
export default function SafeImage({ alt, className = "", ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-pink-light to-peach text-brown/40 ${className}`}
        role="img"
        aria-label={alt}
      >
        <CookieIcon className="w-1/4 h-1/4 min-w-8 min-h-8" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
