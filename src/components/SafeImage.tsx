"use client";

import React, { useState } from "react";
import { Trees, Shield, Sparkles, PawPrint, Ban } from "lucide-react";

interface BagPreviewImageProps {
  src: string;
  alt: string;
  bagColorHex: string;
  isLightBag: boolean;
  brandLabel: string;
  modelLabel: string;
  isCloseUp?: boolean;
  className?: string;
}

/**
 * Renders the user's real bag PNG when dropped into /public/bags/,
 * and falls back gracefully to a polished clubhouse vector silhouette
 * so the UI never looks broken before screenshots are added.
 */
export function BagPreviewImage({
  src,
  alt,
  bagColorHex,
  isLightBag,
  brandLabel,
  modelLabel,
  isCloseUp = false,
  className = "",
}: BagPreviewImageProps) {
  const [hasError, setHasError] = useState(false);

  // Reset error state when switching gallery images
  React.useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!hasError) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          isCloseUp ? "bg-[#16181B]" : "bg-[#F6F6F6]"
        } ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className={
            isCloseUp
              ? "h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              : "h-full w-full object-contain mix-blend-multiply p-2 transition-transform duration-500 group-hover:scale-[1.04]"
          }
        />
      </div>
    );
  }

  const strokeColor = isLightBag ? "#1E2A25" : "#C5A059";
  const detailStroke = isLightBag ? "#B8C2BC" : "#3A424A";
  const pocketFill = isLightBag ? "#FFFFFF" : "#22272D";
  const standLegColor = isLightBag ? "#2B3238" : "#C5A059";

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden px-6 py-5 ${
        isLightBag
          ? "bg-gradient-to-b from-[#EEF2EF] via-[#F7F8F7] to-[#E6EBE7]"
          : "bg-gradient-to-b from-[#162720] via-[#0F382A] to-[#0B231B]"
      } ${className}`}
    >
      {/* Subtle radial spotlight */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isLightBag
            ? "bg-[radial-gradient(circle_at_50%_38%,rgba(197,160,89,0.16),transparent_65%)]"
            : "bg-[radial-gradient(circle_at_50%_38%,rgba(197,160,89,0.22),transparent_65%)]"
        }`}
      />

      {/* Stylized stand golf bag SVG illustration */}
      <svg
        viewBox="0 0 180 220"
        className="relative z-10 h-44 w-36 drop-shadow-[0_14px_20px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-[1.04]"
        aria-label={alt}
      >
        {/* Stand legs */}
        <line
          x1="70"
          y1="72"
          x2="34"
          y2="196"
          stroke={standLegColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <line
          x1="78"
          y1="72"
          x2="50"
          y2="198"
          stroke={standLegColor}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="34" cy="196" r="3" fill={standLegColor} />

        {/* Bag main body */}
        <path
          d="M66 36 C66 26, 126 26, 126 36 L133 186 C133 197, 62 197, 62 186 Z"
          fill={bagColorHex}
          stroke={strokeColor}
          strokeWidth="2.2"
        />

        {/* Top cuff / 14-way collar */}
        <ellipse
          cx="96"
          cy="34"
          rx="30"
          ry="10"
          fill={isLightBag ? "#18241F" : "#0B1210"}
          stroke="#C5A059"
          strokeWidth="2"
        />
        <ellipse
          cx="96"
          cy="33"
          rx="23"
          ry="6"
          fill="none"
          stroke="#C5A059"
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Upper apparel side seam */}
        <path
          d="M74 52 C74 52, 82 110, 74 176"
          fill="none"
          stroke={detailStroke}
          strokeWidth="1.6"
          strokeDasharray="3 3"
        />

        {/* Magnetic valuables pocket */}
        <rect
          x="84"
          y="64"
          width="36"
          height="28"
          rx="8"
          fill={pocketFill}
          stroke={detailStroke}
          strokeWidth="1.5"
        />
        <line
          x1="93"
          y1="78"
          x2="111"
          y2="78"
          stroke="#C5A059"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Custom Ball Pocket */}
        <rect
          x="80"
          y="104"
          width="46"
          height="68"
          rx="12"
          fill={pocketFill}
          stroke={strokeColor}
          strokeWidth="1.8"
        />
        {/* Monogram gold crest accent on ball pocket */}
        <circle
          cx="103"
          cy="132"
          r="11"
          fill="none"
          stroke="#C5A059"
          strokeWidth="1.5"
          strokeDasharray="2 2"
        />
        <text
          x="103"
          y="136"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#C5A059"
          letterSpacing="1"
        >
          VIP
        </text>
        <line
          x1="92"
          y1="154"
          x2="114"
          y2="154"
          stroke="#C5A059"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Rotator Base */}
        <path
          d="M62 184 C62 198, 133 198, 133 184 L131 196 C131 206, 64 206, 64 196 Z"
          fill="#15191D"
          stroke="#C5A059"
          strokeWidth="1.4"
        />
      </svg>

      {/* Subtle brand pill so preview looks intentional & refined */}
      <div
        className={`relative z-10 mt-2 flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide ${
          isLightBag
            ? "border-pine/15 bg-white/85 text-pine"
            : "border-gold/30 bg-pine-deep/70 text-gold-light"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        <span>
          {brandLabel} • {modelLabel}
        </span>
      </div>
    </div>
  );
}

interface LogoPatchImageProps {
  src: string | null;
  alt: string;
  fallbackMotif: "tree" | "crest" | "fox" | "paw" | "none";
  size?: "sm" | "md" | "lg";
  /** For white/light PNG logos so they show crisply on light UI surfaces */
  isWhiteAsset?: boolean;
  /** Render bare transparent graphic without a tile frame (for pocket mockup) */
  frameless?: boolean;
  /** Invert white PNG to dark ink when previewing on a light bag pocket */
  invertForLightPocket?: boolean;
}

/**
 * Renders the custom logo PNG from /public/logos/ when present,
 * or an elegant clubhouse emblem fallback before the PNG files are added.
 */
export function LogoPatchImage({
  src,
  alt,
  fallbackMotif,
  size = "md",
  isWhiteAsset = false,
  frameless = false,
  invertForLightPocket = false,
}: LogoPatchImageProps) {
  const [hasError, setHasError] = useState(false);

  React.useEffect(() => {
    setHasError(false);
  }, [src]);

  const dims =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
      ? "h-20 w-20"
      : "h-14 w-14";

  if (src && !hasError) {
    if (frameless) {
      return (
        <div className={`relative flex shrink-0 items-center justify-center ${dims}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className={`h-full w-full object-contain drop-shadow-xs ${
              isWhiteAsset && invertForLightPocket ? "brightness-0 opacity-85" : ""
            }`}
          />
        </div>
      );
    }

    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border p-1.5 shadow-xs ${
          isWhiteAsset
            ? "border-pine/25 bg-pine"
            : "border-pine/10 bg-white"
        } ${dims}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const iconSize = size === "sm" ? 18 : size === "lg" ? 28 : 24;

  const motifStyles: Record<
    LogoPatchImageProps["fallbackMotif"],
    { bg: string; icon: React.ReactNode }
  > = {
    tree: {
      bg: "bg-pine/10 text-pine border-pine/20",
      icon: <Trees size={iconSize} strokeWidth={1.75} />,
    },
    crest: {
      bg: "bg-gold-soft text-pine border-gold/40",
      icon: <Shield size={iconSize} strokeWidth={1.75} />,
    },
    fox: {
      bg: "bg-crimson-soft text-crimson border-crimson/20",
      icon: <Sparkles size={iconSize} strokeWidth={1.75} />,
    },
    paw: {
      bg: "bg-gold/15 text-[#8A6925] border-gold/45",
      icon: <PawPrint size={iconSize} strokeWidth={1.75} />,
    },
    none: {
      bg: "bg-gray-100 text-gray-500 border-gray-200",
      icon: <Ban size={iconSize} strokeWidth={1.75} />,
    },
  };

  const style = motifStyles[fallbackMotif];

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl border ${style.bg} ${dims}`}
      aria-label={alt}
    >
      {style.icon}
    </div>
  );
}
