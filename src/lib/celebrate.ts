import confetti from "canvas-confetti";
import { GIFT_CONFIG } from "@/data/bags";

export interface LockedBagSummary {
  mode: "preset" | "custom";
  presetTitle?: string;
  brandModel: string;
  divider: string;
  colorName: string;
  personalizationText?: string;
  placement?: string;
  fontStyle?: string;
  threadColor?: string;
  logoName?: string;
  extraNote?: string;
}

/**
 * Triggers a classy Christmas-palette confetti celebration.
 */
export function fireFestiveConfetti() {
  if (typeof window === "undefined") return;
  const prefersReduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) return;

  const colors = ["#0F382A", "#C5A059", "#E5CB94", "#F9FAFB", "#9B2226"];

  // Main center burst
  confetti({
    particleCount: 75,
    spread: 72,
    origin: { y: 0.65 },
    colors,
    ticks: 220,
    scalar: 1.05,
  });

  // Delayed side flourishes
  window.setTimeout(() => {
    confetti({
      particleCount: 38,
      angle: 60,
      spread: 55,
      origin: { x: 0.08, y: 0.72 },
      colors,
      ticks: 190,
      scalar: 0.95,
    });
    confetti({
      particleCount: 38,
      angle: 120,
      spread: 55,
      origin: { x: 0.92, y: 0.72 },
      colors,
      ticks: 190,
      scalar: 0.95,
    });
  }, 180);
}

/**
 * Formats a clean, easy-to-read build summary for Brothey.
 */
export function formatBuildSummary(build: LockedBagSummary): string {
  const lines: string[] = [
    `🎄 Christmas Golf Bag Pick! ⛳`,
    ``,
  ];

  if (build.mode === "preset" && build.presetTitle) {
    lines.push(`Selection: ${build.presetTitle}`);
  } else {
    lines.push(`Selection: Custom Build`);
  }

  lines.push(`• Bag: ${build.brandModel}`);
  lines.push(`• Top Divider: ${build.divider}`);
  lines.push(`• Color: ${build.colorName}`);

  if (build.personalizationText?.trim()) {
    lines.push(`• Name/Initials: "${build.personalizationText.trim()}"`);
    if (build.placement) lines.push(`• Placement: ${build.placement}`);
    if (build.fontStyle) lines.push(`• Font Style: ${build.fontStyle}`);
    if (build.threadColor) lines.push(`• Thread Color: ${build.threadColor}`);
  } else if (build.mode === "custom") {
    lines.push(`• Name/Initials: None (Clean Look)`);
  }

  if (build.logoName) {
    lines.push(`• Logo / Patch: ${build.logoName}`);
  }

  if (build.extraNote?.trim()) {
    lines.push(`• Note: ${build.extraNote.trim()}`);
  }

  lines.push(``);
  lines.push(`Thank you so much — Merry Christmas! 🎅`);

  return lines.join("\n");
}

/**
 * Generates an iOS Safari & Android-compatible sms: deep link.
 */
export function buildSmsHref(summaryText: string): string {
  const encoded = encodeURIComponent(summaryText);
  const phone = GIFT_CONFIG.brotheyPhoneNumber.replace(/[^\d+]/g, "");

  if (typeof navigator !== "undefined") {
    const isAppleMobile =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (isAppleMobile) {
      return `sms:${phone}&body=${encoded}`;
    }
  }

  return `sms:${phone}?body=${encoded}`;
}
