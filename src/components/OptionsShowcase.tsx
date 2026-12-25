"use client";

import React, { useRef, useState } from "react";
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Feather,
  Moon,
  Sliders,
  Sparkles,
  ArrowRight,
  Scale,
  Images,
} from "lucide-react";
import { PRESET_BAG_OPTIONS, PresetBagOption } from "@/data/bags";
import { BagPreviewImage } from "./SafeImage";

interface OptionsShowcaseProps {
  onCustomizePreset: (preset: PresetBagOption) => void;
}

const OPTION_TABS = [
  { index: 0, shortLabel: "1. Brothey's Pick", subLabel: "Vessel White" },
  { index: 1, shortLabel: "2. Stealth Black", subLabel: "Vessel Black" },
  { index: 2, shortLabel: "3. Lightweight", subLabel: "Sun Mountain" },
];

export function OptionsShowcase({
  onCustomizePreset,
}: OptionsShowcaseProps) {
  const [activeOptionIdx, setActiveOptionIdx] = useState(0);
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});
  const imageSliderRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const cardTouchStartX = useRef<number | null>(null);
  const cardTouchStartY = useRef<number | null>(null);

  const activeOption = PRESET_BAG_OPTIONS[activeOptionIdx] ?? PRESET_BAG_OPTIONS[0];

  const goOption = (nextIdx: number) => {
    const total = PRESET_BAG_OPTIONS.length;
    const wrapped = ((nextIdx % total) + total) % total;
    setActiveOptionIdx(wrapped);
  };

  const getActiveImageIndex = (optionId: string) => imageIndices[optionId] ?? 0;

  const scrollToGalleryImage = (optionId: string, idx: number, total: number) => {
    const wrapped = ((idx % total) + total) % total;
    setImageIndices((prev) => ({ ...prev, [optionId]: wrapped }));
    const scroller = imageSliderRefs.current[optionId];
    if (scroller) {
      scroller.scrollTo({
        left: scroller.clientWidth * wrapped,
        behavior: "smooth",
      });
    }
  };

  const handleGalleryScroll = (optionId: string, total: number) => {
    const scroller = imageSliderRefs.current[optionId];
    if (!scroller || scroller.clientWidth === 0) return;
    const idx = Math.round(scroller.scrollLeft / scroller.clientWidth);
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setImageIndices((prev) =>
      prev[optionId] === clamped ? prev : { ...prev, [optionId]: clamped }
    );
  };

  // Swipe left/right on the card details area to switch Options 1 -> 2 -> 3
  const handleCardTouchStart = (e: React.TouchEvent) => {
    cardTouchStartX.current = e.touches[0].clientX;
    cardTouchStartY.current = e.touches[0].clientY;
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (cardTouchStartX.current === null || cardTouchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - cardTouchStartX.current;
    const dy = e.changedTouches[0].clientY - cardTouchStartY.current;
    cardTouchStartX.current = null;
    cardTouchStartY.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goOption(activeOptionIdx + 1);
      else goOption(activeOptionIdx - 1);
    }
  };

  return (
    <section
      id="options"
      className="mx-auto max-w-5xl scroll-mt-6 px-4 py-10 sm:px-6 lg:py-14"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-pine">
          <Sparkles size={13} className="text-gold" />
          Curated Setups • Swipe to Explore
        </span>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-pine sm:text-4xl">
          Choose Your Bag
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-pine/70 sm:text-base">
          Slide between the 3 curated options—and swipe directly on each bag
          photo to see every angle and custom pocket proof.
        </p>
      </div>

      {/* Segmented Option Tabs + Prev/Next Controls */}
      <div className="mx-auto mt-6 max-w-2xl">
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-pine/12 bg-white p-1.5 shadow-xs">
          {OPTION_TABS.map((tab) => {
            const isActive = activeOptionIdx === tab.index;
            return (
              <button
                key={tab.index}
                type="button"
                onClick={() => goOption(tab.index)}
                className={`flex flex-col items-center justify-center rounded-xl px-2 py-2.5 text-center transition-all ${
                  isActive
                    ? "bg-pine text-snow shadow-sm"
                    : "text-pine/70 hover:bg-pine/5 hover:text-pine"
                }`}
              >
                <span className="text-xs font-bold leading-tight sm:text-sm">
                  {tab.shortLabel}
                </span>
                <span
                  className={`mt-0.5 text-[10px] font-medium ${
                    isActive ? "text-gold-light" : "text-pine/50"
                  }`}
                >
                  {tab.subLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN SLIDING PANEL STAGE (Options 1, 2, 3) */}
      <div className="relative mt-5">
        <div className="overflow-hidden rounded-[2rem]">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeOptionIdx * 100}%)` }}
          >
            {PRESET_BAG_OPTIONS.map((option) => {
              const isFeatured = Boolean(option.isFeatured);
              const BadgeIcon =
                option.optionNumber === 1
                  ? Award
                  : option.optionNumber === 2
                  ? Moon
                  : Feather;
              const gallery = option.gallery?.length
                ? option.gallery
                : [{ src: option.imagePath, label: "Full Bag", isCloseUp: false }];
              const currentImgIdx = getActiveImageIndex(option.id);
              const hasMultiple = gallery.length > 1;

              return (
                <div key={option.id} className="w-full shrink-0 px-0.5">
                  <article
                    className={`group overflow-hidden rounded-[2rem] bg-white ${
                      isFeatured
                        ? "border-2 border-gold shadow-[0_20px_50px_-20px_rgba(15,56,42,0.24)]"
                        : "border border-pine/12 shadow-[0_14px_40px_-18px_rgba(15,56,42,0.16)]"
                    }`}
                  >
                    {/* Featured Gold Ribbon for Option 1 */}
                    {isFeatured && (
                      <div className="gold-shimmer flex items-center justify-between px-5 py-2.5 text-pine-deep">
                        <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em]">
                          <Award size={15} strokeWidth={2.4} />
                          Brothey&apos;s Pick • Recommended
                        </span>
                        <span className="rounded-full bg-pine/15 px-2.5 py-0.5 text-[11px] font-bold">
                          Option 01 of 03
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* LEFT / TOP: SWIPEABLE MULTI-PHOTO GALLERY */}
                      <div className="relative lg:col-span-6 lg:border-r lg:border-pine/10">
                        <div className="relative bg-[#F6F6F6]">
                          {/* Horizontal snap-scrolling image track */}
                          <div
                            ref={(el) => {
                              imageSliderRefs.current[option.id] = el;
                            }}
                            onScroll={() =>
                              handleGalleryScroll(option.id, gallery.length)
                            }
                            className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar"
                          >
                            {gallery.map((img) => (
                              <div
                                key={img.src}
                                className="w-full shrink-0 snap-center"
                              >
                                <BagPreviewImage
                                  src={img.src}
                                  alt={`${option.title} — ${img.label}`}
                                  bagColorHex={option.colorHex}
                                  isLightBag={option.isLightBag}
                                  brandLabel={
                                    option.modelId === "vessel-player-v"
                                      ? "Vessel"
                                      : "Sun Mountain"
                                  }
                                  modelLabel={
                                    option.modelId === "vessel-player-v"
                                      ? "Player V • 14-Way"
                                      : "Eclipse"
                                  }
                                  isCloseUp={img.isCloseUp}
                                  className="aspect-square max-h-[420px] w-full sm:max-h-[460px]"
                                />
                              </div>
                            ))}
                          </div>

                          {/* Top-left badge for non-featured options */}
                          {!isFeatured && (
                            <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-pine/10 bg-white/92 px-3 py-1 text-xs font-semibold text-pine shadow-xs backdrop-blur-xs">
                              <BadgeIcon size={13} className="text-gold" />
                              Option 0{option.optionNumber} • {option.badge}
                            </div>
                          )}

                          {/* Photo counter badge */}
                          {hasMultiple && (
                            <div className="pointer-events-none absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-pine-deep/75 px-2.5 py-1 text-[11px] font-semibold text-snow backdrop-blur-xs">
                              <Images size={11} className="text-gold-light" />
                              <span>
                                {currentImgIdx + 1} / {gallery.length}
                              </span>
                            </div>
                          )}

                          {/* Gallery Left/Right Arrows */}
                          {hasMultiple && (
                            <>
                              <button
                                type="button"
                                aria-label="Previous photo"
                                onClick={() =>
                                  scrollToGalleryImage(
                                    option.id,
                                    currentImgIdx - 1,
                                    gallery.length
                                  )
                                }
                                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-pine/15 bg-white/92 text-pine shadow-md backdrop-blur-xs transition hover:bg-white active:scale-95"
                              >
                                <ChevronLeft size={18} />
                              </button>
                              <button
                                type="button"
                                aria-label="Next photo"
                                onClick={() =>
                                  scrollToGalleryImage(
                                    option.id,
                                    currentImgIdx + 1,
                                    gallery.length
                                  )
                                }
                                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-pine/15 bg-white/92 text-pine shadow-md backdrop-blur-xs transition hover:bg-white active:scale-95"
                              >
                                <ChevronRight size={18} />
                              </button>
                            </>
                          )}

                          {/* Weight pill */}
                          <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-pine/90 px-2.5 py-1 text-[11px] font-semibold text-snow shadow-xs backdrop-blur-xs">
                            <Scale size={11} className="text-gold-light" />
                            {option.weight}
                          </div>
                        </div>

                        {/* Photo Angle Switcher Strip (Thumbnails + Labels) */}
                        {hasMultiple && (
                          <div className="flex items-center gap-2 overflow-x-auto border-t border-pine/10 bg-[#F9FAF9] px-4 py-3 no-scrollbar">
                            {gallery.map((img, i) => {
                              const active = i === currentImgIdx;
                              return (
                                <button
                                  key={img.src}
                                  type="button"
                                  onClick={() =>
                                    scrollToGalleryImage(
                                      option.id,
                                      i,
                                      gallery.length
                                    )
                                  }
                                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                                    active
                                      ? "border-pine bg-pine text-snow shadow-xs"
                                      : "border-pine/12 bg-white text-pine/75 hover:border-gold"
                                  }`}
                                >
                                  <span
                                    className={`h-7 w-7 overflow-hidden rounded-lg border ${
                                      active
                                        ? "border-gold/60"
                                        : "border-pine/10"
                                    } ${img.isCloseUp ? "bg-[#16181B]" : "bg-[#F6F6F6]"}`}
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={img.src}
                                      alt={img.label}
                                      className={`h-full w-full ${
                                        img.isCloseUp
                                          ? "object-cover"
                                          : "object-contain p-0.5"
                                      }`}
                                    />
                                  </span>
                                  <span>{img.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* RIGHT / BOTTOM: SPECS & ACTIONS (Swipeable to switch Options 1-3) */}
                      <div
                        onTouchStart={handleCardTouchStart}
                        onTouchEnd={handleCardTouchEnd}
                        className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                            {option.subtitle}
                          </p>
                          <h3 className="mt-1 font-serif text-2xl font-semibold text-pine sm:text-3xl">
                            {option.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-pine/75">
                            {option.description}
                          </p>

                          {/* Spec Checklist */}
                          <ul className="mt-5 space-y-2.5 border-t border-pine/10 pt-4">
                            {option.highlights.map((spec) => (
                              <li
                                key={spec}
                                className="flex items-start gap-2.5 text-xs font-medium text-pine/85 sm:text-sm"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-pine/8 text-pine">
                                  <Check size={11} strokeWidth={2.75} />
                                </span>
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Action */}
                        <div className="mt-6 border-t border-pine/8 pt-5">
                          <button
                            type="button"
                            onClick={() => onCustomizePreset(option)}
                            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-pine/15 bg-snow px-5 py-3.5 text-sm font-semibold text-pine transition hover:border-gold hover:bg-gold-soft/45 active:scale-[0.99]"
                          >
                            <Sliders size={15} className="text-gold" />
                            <span>Customize This Bag in the Builder</span>
                            <ArrowRight size={15} className="text-pine/60" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Option Slider Navigation Footer (Prev / Dots / Next) */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goOption(activeOptionIdx - 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-pine/15 bg-white px-4 py-2 text-xs font-semibold text-pine shadow-2xs transition hover:border-gold hover:bg-gold-soft/40 active:scale-95"
          >
            <ChevronLeft size={15} />
            <span>Prev Option</span>
          </button>

          <div className="flex items-center gap-2">
            {PRESET_BAG_OPTIONS.map((opt, idx) => (
              <button
                key={opt.id}
                type="button"
                aria-label={`View Option ${opt.optionNumber}: ${opt.badge}`}
                onClick={() => goOption(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  activeOptionIdx === idx
                    ? "w-7 bg-pine"
                    : "w-2.5 bg-pine/20 hover:bg-pine/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goOption(activeOptionIdx + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-pine/15 bg-white px-4 py-2 text-xs font-semibold text-pine shadow-2xs transition hover:border-gold hover:bg-gold-soft/40 active:scale-95"
          >
            <span>Next Option</span>
            <ChevronRight size={15} />
          </button>
        </div>

        <p className="mt-2 text-center text-[11px] font-medium text-pine/50">
          Viewing Option {activeOption.optionNumber} of 3 — {activeOption.title}
        </p>
      </div>
    </section>
  );
}
