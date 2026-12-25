"use client";

import React, { useState, useMemo } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Sparkles,
  Scale,
  RotateCcw,
  AlertCircle,
  PawPrint,
} from "lucide-react";
import {
  BAG_MODELS,
  BagModel,
  FONT_STYLE_OPTIONS,
  LOGO_PATCH_OPTIONS,
  PLACEMENT_OPTIONS,
  THREAD_COLORS,
} from "@/data/bags";
import { LogoPatchImage } from "./SafeImage";
import { formatBuildSummary } from "@/lib/celebrate";

export interface CustomBuildState {
  modelId: BagModel["id"];
  divider: string;
  colorId: string;
  text: string;
  placementId: string;
  fontStyleId: "block" | "script";
  threadColorId: string;
  logoId: string;
  extraNote: string;
}

interface BagBuilderWizardProps {
  build: CustomBuildState;
  onChange: (next: CustomBuildState) => void;
  step: number;
  onStepChange: (nextStep: number) => void;
  onReset: () => void;
}

const STEPS = [
  { id: 1, label: "Model" },
  { id: 2, label: "Color" },
  { id: 3, label: "Text" },
  { id: 4, label: "Patch" },
  { id: 5, label: "Review" },
];

export function BagBuilderWizard({
  build,
  onChange,
  step,
  onStepChange,
  onReset,
}: BagBuilderWizardProps) {
  const [copied, setCopied] = useState(false);

  const selectedModel = useMemo(
    () => BAG_MODELS.find((m) => m.id === build.modelId) ?? BAG_MODELS[0],
    [build.modelId]
  );

  const selectedColor = useMemo(
    () =>
      selectedModel.colors.find((c) => c.id === build.colorId) ??
      selectedModel.colors[0],
    [selectedModel, build.colorId]
  );

  const selectedPlacement = useMemo(
    () =>
      PLACEMENT_OPTIONS.find((p) => p.id === build.placementId) ??
      PLACEMENT_OPTIONS[0],
    [build.placementId]
  );

  const selectedFont = useMemo(
    () =>
      FONT_STYLE_OPTIONS.find((f) => f.id === build.fontStyleId) ??
      FONT_STYLE_OPTIONS[0],
    [build.fontStyleId]
  );

  const selectedThread = useMemo(
    () =>
      THREAD_COLORS.find((t) => t.id === build.threadColorId) ??
      THREAD_COLORS[0],
    [build.threadColorId]
  );

  const selectedLogo = useMemo(
    () =>
      LOGO_PATCH_OPTIONS.find((l) => l.id === build.logoId) ??
      LOGO_PATCH_OPTIONS[0],
    [build.logoId]
  );

  const lowContrastWarning = useMemo(() => {
    if (!build.text.trim()) return false;
    if (selectedColor.id === "white" && selectedThread.id === "white") return true;
    if (selectedColor.id === "black" && selectedThread.id === "black") return true;
    if (selectedColor.id === "navy" && selectedThread.id === "navy") return true;
    return false;
  }, [build.text, selectedColor.id, selectedThread.id]);

  const summaryText = useMemo(
    () =>
      formatBuildSummary({
        mode: "custom",
        brandModel: `${selectedModel.brand} ${selectedModel.modelName}`,
        divider: build.divider,
        colorName: selectedColor.name,
        personalizationText: build.text,
        placement: selectedPlacement.label,
        fontStyle: selectedFont.label,
        threadColor: selectedThread.name,
        logoName:
          selectedLogo.id === "penny"
            ? `${selectedLogo.name} (${selectedLogo.subtitle})`
            : selectedLogo.name,
        extraNote: build.extraNote,
      }),
    [
      selectedModel,
      build.divider,
      selectedColor,
      build.text,
      selectedPlacement,
      selectedFont,
      selectedThread,
      selectedLogo,
      build.extraNote,
    ]
  );

  const handleModelSelect = (model: BagModel) => {
    const colorStillValid = model.colors.some((c) => c.id === build.colorId);
    onChange({
      ...build,
      modelId: model.id,
      divider: model.defaultDivider,
      colorId: colorStillValid ? build.colorId : model.colors[0].id,
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = summaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const goStep = (target: number) => {
    onStepChange(Math.max(1, Math.min(5, target)));
  };

  return (
    <section
      id="builder"
      className="mx-auto max-w-6xl scroll-mt-6 px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="overflow-hidden rounded-[2rem] border border-pine/12 bg-white shadow-[0_24px_60px_-24px_rgba(15,56,42,0.18)]">
        {/* Builder Header Banner */}
        <div className="border-b border-gold/20 bg-gradient-to-r from-pine via-[#134232] to-pine-deep px-5 py-6 text-snow sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                <Sparkles size={12} />
                Option 04 • Guided Bag Studio
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-snow sm:text-3xl">
                Build Your Custom Setup
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                onReset();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-snow/80 transition hover:bg-white/15 hover:text-snow"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>

          {/* 5-Step Progress Bar */}
          <div className="mt-6 grid grid-cols-5 gap-2">
            {STEPS.map((item) => {
              const isCurrent = step === item.id;
              const isCompleted = step > item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goStep(item.id)}
                  className="group flex flex-col items-center gap-1.5 text-center focus:outline-none"
                >
                  <div className="flex w-full items-center gap-1">
                    <span
                      className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "bg-gold"
                          : isCompleted
                          ? "bg-gold/65"
                          : "bg-white/20 group-hover:bg-white/35"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-semibold tracking-wide transition ${
                      isCurrent
                        ? "text-gold-light"
                        : isCompleted
                        ? "text-snow/90"
                        : "text-snow/50"
                    }`}
                  >
                    {item.id}. {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Builder Content: Steps + Live Preview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Live Preview Summary Card (Compact top strip on mobile, sticky right column on desktop) */}
          <div className="border-b border-pine/10 bg-[#F4F7F5] p-5 lg:order-2 lg:col-span-5 lg:border-b-0 lg:border-l sm:p-6">
            <div className="lg:sticky lg:top-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-pine/60">
                  Live Build Preview
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-pine shadow-2xs">
                  <Scale size={11} className="text-gold" />
                  {selectedModel.weightRange}
                </span>
              </div>

              {/* Ball Pocket Live Visual Mockup */}
              <div className="mt-3 flex flex-col items-center justify-center rounded-2xl border border-pine/10 bg-gradient-to-b from-white to-[#EEF2EF] p-5 shadow-inner">
                <div
                  className="relative flex w-48 flex-col items-center justify-center rounded-[1.75rem] border-2 px-4 py-6 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.22)] transition-colors duration-300"
                  style={{
                    backgroundColor: selectedColor.hex,
                    borderColor: selectedColor.isLight ? "#D2DAD5" : "#C5A059",
                    minHeight: "196px",
                  }}
                >
                  {/* Stitched pocket piping detail */}
                  <div
                    className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-dashed opacity-40"
                    style={{
                      borderColor: selectedColor.isLight ? "#0F382A" : "#E2CB96",
                    }}
                  />

                  {/* Placement indicator pill when Side Panel selected */}
                  {build.placementId === "side-panel" && build.text.trim() && (
                    <span className="mb-2 rounded-full bg-gold/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold">
                      Side Panel Embroidery
                    </span>
                  )}

                  {/* Top Arc Text */}
                  {build.text.trim() && build.placementId === "ball-pocket-top" && (
                    <p
                      className={`relative z-10 mb-2 max-w-full truncate text-center leading-tight ${
                        build.fontStyleId === "script"
                          ? "font-script text-2xl"
                          : "font-sans text-xs font-extrabold uppercase tracking-[0.18em]"
                      }`}
                      style={{ color: selectedThread.hex }}
                    >
                      {build.text.trim()}
                    </p>
                  )}

                  {/* Selected Logo / Patch */}
                  {selectedLogo.id !== "no-logo" ? (
                    <div className="relative z-10 my-1 flex flex-col items-center">
                      <LogoPatchImage
                        src={selectedLogo.imagePath}
                        alt={selectedLogo.name}
                        fallbackMotif={selectedLogo.fallbackMotif}
                        size="lg"
                        isWhiteAsset={selectedLogo.id === "ghost-tree"}
                        frameless={
                          selectedLogo.id === "ghost-tree" ||
                          selectedLogo.id === "turner-hill" ||
                          selectedLogo.id === "fox-hopyard" ||
                          selectedLogo.id === "penny"
                        }
                        invertForLightPocket={selectedColor.isLight}
                      />
                    </div>
                  ) : (
                    !build.text.trim() && (
                      <div
                        className="relative z-10 text-center text-[11px] font-semibold uppercase tracking-[0.16em] opacity-45"
                        style={{
                          color: selectedColor.isLight ? "#0F382A" : "#F9FAFB",
                        }}
                      >
                        Clean Tour Pocket
                      </div>
                    )
                  )}

                  {/* Center / Side Text */}
                  {build.text.trim() && build.placementId !== "ball-pocket-top" && (
                    <p
                      className={`relative z-10 mt-2 max-w-full truncate text-center leading-tight ${
                        build.fontStyleId === "script"
                          ? "font-script text-2xl"
                          : "font-sans text-xs font-extrabold uppercase tracking-[0.18em]"
                      }`}
                      style={{ color: selectedThread.hex }}
                    >
                      {build.text.trim()}
                    </p>
                  )}
                </div>

                <p className="mt-3 text-center text-[11px] font-medium text-pine/55">
                  Stylized pocket mockup • Final embroidery proofed before order
                </p>
              </div>

              {/* Compact Spec Summary List */}
              <dl className="mt-4 space-y-2 rounded-2xl border border-pine/8 bg-white p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-pine/55">Bag Model</dt>
                  <dd className="text-right font-semibold text-pine">
                    {selectedModel.shortName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-pine/55">Divider</dt>
                  <dd className="text-right font-semibold text-pine">
                    {build.divider}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-pine/55">Color</dt>
                  <dd className="flex items-center gap-1.5 font-semibold text-pine">
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    {selectedColor.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-pine/55">Text</dt>
                  <dd className="text-right font-semibold text-pine">
                    {build.text.trim() ? (
                      <span>
                        &ldquo;{build.text.trim()}&rdquo; • {selectedFont.label}
                      </span>
                    ) : (
                      <span className="text-pine/45">None (Clean)</span>
                    )}
                  </dd>
                </div>
                {build.text.trim() && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-pine/55">Thread</dt>
                    <dd className="flex items-center gap-1.5 font-semibold text-pine">
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: selectedThread.hex }}
                      />
                      {selectedThread.name}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-pine/55">Logo / Patch</dt>
                  <dd className="text-right font-semibold text-pine">
                    {selectedLogo.name}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Interactive Step Area */}
          <div className="p-5 sm:p-7 lg:order-1 lg:col-span-7">
            {/* STEP 1: BRAND & MODEL */}
            {step === 1 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Step 1 of 5
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-pine">
                  Pick Your Brand &amp; Model
                </h3>
                <p className="mt-1 text-sm text-pine/70">
                  Decide what matters most on the course: tour-grade luxury feel
                  or lighter weight for walking 18.
                </p>

                <div className="mt-5 space-y-4">
                  {BAG_MODELS.map((model) => {
                    const isSelected = model.id === build.modelId;
                    return (
                      <div
                        key={model.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleModelSelect(model)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleModelSelect(model);
                          }
                        }}
                        className={`cursor-pointer rounded-2xl border-2 p-5 transition-all ${
                          isSelected
                            ? "border-pine bg-pine/[0.03] shadow-sm"
                            : "border-pine/10 bg-white hover:border-gold/60"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-gold">
                              {model.brand}
                            </span>
                            <h4 className="font-serif text-xl font-semibold text-pine">
                              {model.modelName}
                            </h4>
                            <p className="mt-0.5 text-xs text-pine/65 sm:text-sm">
                              {model.tagline}
                            </p>
                          </div>

                          <div
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                              isSelected
                                ? "border-pine bg-pine text-snow"
                                : "border-pine/20 bg-white"
                            }`}
                          >
                            {isSelected && <Check size={14} strokeWidth={3} />}
                          </div>
                        </div>

                        {/* Quick Pro / Con Pills */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {model.pros.map((pro) => (
                            <span
                              key={pro}
                              className="inline-flex items-center gap-1 rounded-full bg-pine/8 px-2.5 py-1 text-[11px] font-semibold text-pine"
                            >
                              <Check size={11} className="text-pine" />
                              {pro}
                            </span>
                          ))}
                          <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-1 text-[11px] font-semibold text-[#7A5B1F]">
                            Trade-off: {model.tradeoff}
                          </span>
                        </div>

                        {/* Divider sub-options if model has >1 */}
                        {isSelected && model.dividerOptions.length > 1 && (
                          <div
                            className="mt-4 border-t border-pine/10 pt-3.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <p className="text-[11px] font-bold uppercase tracking-wider text-pine/60">
                              Choose Top Divider Style
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {model.dividerOptions.map((divOpt) => {
                                const active = build.divider === divOpt;
                                return (
                                  <button
                                    key={divOpt}
                                    type="button"
                                    onClick={() =>
                                      onChange({ ...build, divider: divOpt })
                                    }
                                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                                      active
                                        ? "border-pine bg-pine text-snow"
                                        : "border-pine/15 bg-white text-pine hover:border-gold"
                                    }`}
                                  >
                                    {divOpt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: BAG COLOR */}
            {step === 2 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Step 2 of 5
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-pine">
                  Select Your Colorway
                </h3>
                <p className="mt-1 text-sm text-pine/70">
                  Color swatches tailored for the{" "}
                  <span className="font-semibold text-pine">
                    {selectedModel.shortName}
                  </span>
                  .
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedModel.colors.map((color) => {
                    const isSelected = color.id === selectedColor.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() =>
                          onChange({ ...build, colorId: color.id })
                        }
                        className={`flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all ${
                          isSelected
                            ? "border-pine bg-pine/[0.03] shadow-xs"
                            : "border-pine/10 bg-white hover:border-gold/60"
                        }`}
                      >
                        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-black/15 shadow-inner"
                          style={{ backgroundColor: color.hex }}
                        >
                          {isSelected && (
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full shadow-xs ${
                                color.isLight
                                  ? "bg-pine text-snow"
                                  : "bg-gold text-pine-deep"
                              }`}
                            >
                              <Check size={14} strokeWidth={3} />
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-pine">
                            {color.name}
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-pine/65">
                            {color.vibe}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: TEXT PERSONALIZATION */}
            {step === 3 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Step 3 of 5
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-pine">
                  Personalize Your Embroidery
                </h3>
                <p className="mt-1 text-sm text-pine/70">
                  Add your initials, nickname, or full name—or leave blank for a
                  clean tour-pro look.
                </p>

                <div className="mt-5 space-y-5">
                  {/* Text Input */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="bag-text-input"
                        className="text-xs font-bold uppercase tracking-wider text-pine/70"
                      >
                        Initials or Full Name
                      </label>
                      <span className="text-[11px] font-medium text-pine/45">
                        {build.text.length}/18 chars
                      </span>
                    </div>
                    <div className="relative mt-1.5">
                      <input
                        id="bag-text-input"
                        type="text"
                        maxLength={18}
                        value={build.text}
                        onChange={(e) =>
                          onChange({ ...build, text: e.target.value })
                        }
                        placeholder="e.g. MIKEY or M.S."
                        className="w-full rounded-xl border border-pine/15 bg-snow px-4 py-3 text-base font-medium text-pine placeholder:text-pine/35 focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25"
                      />
                      {build.text && (
                        <button
                          type="button"
                          onClick={() => onChange({ ...build, text: "" })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-pine/55 hover:bg-pine/5 hover:text-pine"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Font Style Toggle */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-pine/70">
                      Font Style
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {FONT_STYLE_OPTIONS.map((font) => {
                        const isSelected = build.fontStyleId === font.id;
                        return (
                          <button
                            key={font.id}
                            type="button"
                            onClick={() =>
                              onChange({ ...build, fontStyleId: font.id })
                            }
                            className={`rounded-2xl border-2 p-3.5 text-left transition ${
                              isSelected
                                ? "border-pine bg-pine/[0.03]"
                                : "border-pine/10 bg-white hover:border-gold/60"
                            }`}
                          >
                            <div
                              className={`text-pine ${
                                font.id === "script"
                                  ? "font-script text-2xl leading-none"
                                  : "font-sans text-sm font-extrabold uppercase tracking-[0.16em]"
                              }`}
                            >
                              {build.text.trim() || font.sample}
                            </div>
                            <div className="mt-2 text-xs font-semibold text-pine">
                              {font.label}
                            </div>
                            <div className="text-[11px] text-pine/60">
                              {font.description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Placement Toggle */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-pine/70">
                      Placement
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {PLACEMENT_OPTIONS.map((placement) => {
                        const isSelected = build.placementId === placement.id;
                        return (
                          <button
                            key={placement.id}
                            type="button"
                            onClick={() =>
                              onChange({ ...build, placementId: placement.id })
                            }
                            className={`rounded-xl border-2 px-3.5 py-2.5 text-left transition ${
                              isSelected
                                ? "border-pine bg-pine text-snow"
                                : "border-pine/10 bg-white text-pine hover:border-gold/60"
                            }`}
                          >
                            <div className="text-xs font-semibold">
                              {placement.label}
                            </div>
                            <div
                              className={`mt-0.5 text-[11px] leading-snug ${
                                isSelected ? "text-snow/75" : "text-pine/55"
                              }`}
                            >
                              {placement.description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Thread Color */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-pine/70">
                      Thread Color —{" "}
                      <span className="text-pine">{selectedThread.name}</span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                      {THREAD_COLORS.map((thread) => {
                        const isSelected = thread.id === selectedThread.id;
                        return (
                          <button
                            key={thread.id}
                            type="button"
                            onClick={() =>
                              onChange({ ...build, threadColorId: thread.id })
                            }
                            aria-label={thread.name}
                            title={thread.name}
                            className={`flex items-center gap-2 rounded-full border-2 py-1.5 pl-2 pr-3 text-xs font-semibold transition ${
                              isSelected
                                ? "border-pine bg-pine/5 text-pine"
                                : "border-pine/10 bg-white text-pine/75 hover:border-gold/60"
                            }`}
                          >
                            <span
                              className="h-4 w-4 rounded-full border border-black/20"
                              style={{ backgroundColor: thread.hex }}
                            />
                            {thread.name}
                          </button>
                        );
                      })}
                    </div>

                    {lowContrastWarning && (
                      <div className="mt-3 flex items-center gap-2 rounded-xl border border-gold/40 bg-gold-soft px-3 py-2 text-xs font-medium text-pine">
                        <AlertCircle size={15} className="shrink-0 text-gold" />
                        <span>
                          Heads up: {selectedThread.name} thread blends into a{" "}
                          {selectedColor.name} bag. Gold or Pine Green really
                          pops!
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: LOGO / PATCH SELECTION */}
            {step === 4 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Step 4 of 5
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-pine">
                  Choose a Custom Logo or Patch
                </h3>
                <p className="mt-1 text-sm text-pine/70">
                  Pick a favorite course emblem, bring Penny along for every
                  round, or keep it clean.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {LOGO_PATCH_OPTIONS.map((logo) => {
                    const isSelected = logo.id === selectedLogo.id;
                    const isPenny = logo.id === "penny";
                    return (
                      <button
                        key={logo.id}
                        type="button"
                        onClick={() => onChange({ ...build, logoId: logo.id })}
                        className={`relative flex items-center gap-3.5 rounded-2xl border-2 p-3.5 text-left transition-all ${
                          isSelected
                            ? "border-pine bg-pine/[0.03] shadow-xs"
                            : isPenny
                            ? "border-gold/45 bg-gold-soft/35 hover:border-gold"
                            : "border-pine/10 bg-white hover:border-gold/60"
                        }`}
                      >
                        <LogoPatchImage
                          src={logo.imagePath}
                          alt={logo.name}
                          fallbackMotif={logo.fallbackMotif}
                          size="md"
                          isWhiteAsset={logo.id === "ghost-tree"}
                        />

                        <div className="min-w-0 flex-1 pr-5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-pine">
                              {logo.name}
                            </span>
                            {logo.badgeText && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-gold/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7A5B1F]">
                                <PawPrint size={10} />
                                {logo.badgeText}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-pine/65">
                            {logo.subtitle}
                          </p>
                        </div>

                        <div
                          className={`absolute right-3.5 top-3.5 flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                            isSelected
                              ? "border-pine bg-pine text-snow"
                              : "border-pine/20 bg-white"
                          }`}
                        >
                          {isSelected && <Check size={12} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5: REVIEW BUILD */}
            {step === 5 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Step 5 of 5
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-pine">
                  Your Custom Build
                </h3>
                <p className="mt-1 text-sm text-pine/70">
                  Here&apos;s your full setup—show this screen to Brothey
                  whenever you&apos;re ready to order!
                </p>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-gold/40 bg-snow p-5">
                    <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-pine/50">
                          Brand &amp; Model
                        </span>
                        <p className="font-semibold text-pine">
                          {selectedModel.brand} {selectedModel.modelName}
                        </p>
                        <p className="text-xs text-pine/65">{build.divider}</p>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-pine/50">
                          Bag Color
                        </span>
                        <p className="flex items-center gap-2 font-semibold text-pine">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: selectedColor.hex }}
                          />
                          {selectedColor.name}
                        </p>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-pine/50">
                          Embroidery Text
                        </span>
                        <p className="font-semibold text-pine">
                          {build.text.trim()
                            ? `"${build.text.trim()}"`
                            : "None (Clean Look)"}
                        </p>
                        {build.text.trim() && (
                          <p className="text-xs text-pine/65">
                            {selectedFont.label} • {selectedThread.name} •{" "}
                            {selectedPlacement.label}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-pine/50">
                          Logo / Patch
                        </span>
                        <p className="font-semibold text-pine">
                          {selectedLogo.name}
                        </p>
                        <p className="text-xs text-pine/65">
                          {selectedLogo.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-gold/50 bg-gold-soft px-5 py-3.5 text-sm font-semibold text-pine transition hover:bg-gold/25 active:scale-[0.99]"
                  >
                    {copied ? (
                      <>
                        <Check size={16} />
                        Copied Build Summary!
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        Copy Build Summary
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Wizard Navigation Footer */}
            <div className="mt-7 flex items-center justify-between border-t border-pine/10 pt-5">
              <button
                type="button"
                onClick={() => goStep(step - 1)}
                disabled={step === 1}
                className="inline-flex items-center gap-1.5 rounded-xl border border-pine/15 px-4 py-2.5 text-sm font-semibold text-pine transition hover:bg-pine/5 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft size={16} />
                Back
              </button>

              <span className="text-xs font-semibold text-pine/45">
                Step {step} of 5
              </span>

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => goStep(step + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-pine px-5 py-2.5 text-sm font-semibold text-snow shadow-xs transition hover:bg-pine-light active:scale-[0.99]"
                >
                  Next
                  <ChevronRight size={16} className="text-gold-light" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-pine/15 px-4 py-2.5 text-xs font-semibold text-pine/70 transition hover:bg-pine/5 hover:text-pine"
                >
                  Edit from Start
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
