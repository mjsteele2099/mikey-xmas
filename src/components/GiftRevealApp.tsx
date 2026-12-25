"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  Gift,
  QrCode,
  Snowflake,
  Sparkles,
} from "lucide-react";
import {
  BAG_MODELS,
  GIFT_CONFIG,
  PresetBagOption,
} from "@/data/bags";
import { Snowfall } from "./Snowfall";
import { OptionsShowcase } from "./OptionsShowcase";
import { BagBuilderWizard, CustomBuildState } from "./BagBuilderWizard";

const DEFAULT_BUILD: CustomBuildState = {
  modelId: "vessel-player-v",
  divider: BAG_MODELS[0].defaultDivider,
  colorId: "white",
  text: "",
  placementId: "ball-pocket-center",
  fontStyleId: "block",
  threadColorId: "pine",
  logoId: "ghost-tree",
  extraNote: "",
};

export function GiftRevealApp() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [customBuild, setCustomBuild] =
    useState<CustomBuildState>(DEFAULT_BUILD);
  const [builderStep, setBuilderStep] = useState(1);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCustomizePreset = (preset: PresetBagOption) => {
    const model =
      BAG_MODELS.find((m) => m.id === preset.modelId) ?? BAG_MODELS[0];
    setCustomBuild({
      ...DEFAULT_BUILD,
      modelId: model.id,
      divider: model.defaultDivider,
      colorId: preset.colorId,
      threadColorId: preset.isLightBag ? "pine" : "gold",
    });
    setBuilderStep(3); // Jump straight to personalization since model & color are pre-filled
    scrollToSection("builder");
  };

  return (
    <div className="relative min-h-screen bg-snow text-[#10201A]">
      <Snowfall enabled={snowEnabled} />

      {/* Top Subtle Floating Controls */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-pine-deep/70 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-gold-light uppercase backdrop-blur-md">
          <Gift size={13} className="text-gold" />
          <span>{GIFT_CONFIG.holidaySeason}</span>
        </div>

        <button
          type="button"
          onClick={() => setSnowEnabled((prev) => !prev)}
          aria-pressed={snowEnabled}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-pine-deep/70 px-3 py-1.5 text-[11px] font-semibold text-snow/90 backdrop-blur-md transition hover:bg-pine-deep"
        >
          <Snowflake
            size={13}
            className={snowEnabled ? "text-gold-light" : "text-snow/45"}
          />
          <span>{snowEnabled ? "Snow On" : "Snow Off"}</span>
        </button>
      </header>

      {/* HERO / REVEAL SCREEN */}
      <section className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-pine-deep via-pine to-[#134232] px-5 pb-16 pt-24 text-center text-snow">
        {/* Elevated editorial architectural borders & ambient glow */}
        <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-gold/20 sm:inset-7" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-crimson/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl">
          {/* Festive Wax-Seal / Holiday Crest Pill */}
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light shadow-xs backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-crimson ring-2 ring-crimson/40" />
            <span>{GIFT_CONFIG.heroEyebrow}</span>
            <Sparkles size={13} className="text-gold" />
          </div>

          <h1 className="mt-7 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-snow sm:text-5xl md:text-6xl">
            Merry Christmas!
            <span className="mt-2 block text-gold-light">
              Your Real Gift Didn&apos;t Fit in the Box.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-snow/80 sm:text-lg">
            {GIFT_CONFIG.heroSubheadline}
          </p>

          {/* Primary Reveal CTA */}
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => scrollToSection("options")}
              className="gold-shimmer inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-bold text-pine-deep shadow-[0_14px_35px_-10px_rgba(197,160,89,0.55)] transition hover:brightness-105 active:scale-[0.99] sm:w-auto"
            >
              <span>{GIFT_CONFIG.heroCta}</span>
              <ArrowDown size={18} strokeWidth={2.4} />
            </button>
          </div>
        </div>

        {/* Bottom Subtle Scroll Hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.22em] text-snow/45">
          Scroll to Unwrap
        </div>
      </section>

      {/* OPTIONS SHOWCASE */}
      <main>
        <OptionsShowcase onCustomizePreset={handleCustomizePreset} />

        {/* OPTION 4: INTERACTIVE GUIDED BAG BUILDER */}
        <BagBuilderWizard
          build={customBuild}
          onChange={setCustomBuild}
          step={builderStep}
          onStepChange={setBuilderStep}
          onReset={() => {
            setCustomBuild(DEFAULT_BUILD);
            setBuilderStep(1);
          }}
        />
      </main>

      {/* CLUBHOUSE HOLIDAY FOOTER */}
      <footer className="mt-8 border-t border-pine/10 bg-pine-deep px-4 py-10 text-center text-snow/75">
        <div className="mx-auto max-w-4xl">
          <p className="font-serif text-lg text-gold-light">
            Merry Christmas &amp; Fairways Ahead
          </p>
          <p className="mt-1 text-xs text-snow/55">
            Custom Golf Bag Reveal • Built for effortless iPhone viewing
          </p>

          <div className="mt-5 flex items-center justify-center">
            <Link
              href="/qr"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-snow/80 transition hover:border-gold/40 hover:bg-white/12 hover:text-gold-light"
            >
              <QrCode size={13} className="text-gold" />
              Printable Box QR Code (/qr)
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
