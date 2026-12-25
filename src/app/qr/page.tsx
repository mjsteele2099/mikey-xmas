"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import {
  ArrowLeft,
  Download,
  Gift,
  Printer,
  Sparkles,
  Check,
  Copy,
} from "lucide-react";
import { GIFT_CONFIG } from "@/data/bags";

export default function QrCodePage() {
  const [targetUrl, setTargetUrl] = useState("https://your-bag-reveal.vercel.app");
  const [copiedUrl, setCopiedUrl] = useState(false);
  const qrCanvasWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setTargetUrl(window.location.origin);
    }
  }, []);

  const handleDownloadPng = () => {
    const canvas = qrCanvasWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "christmas-golf-bag-qr.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2EF] px-4 py-8 text-pine sm:py-12">
      {/* Non-printable Controls Bar */}
      <div className="no-print mx-auto mb-8 max-w-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-pine/15 bg-white px-4 py-2 text-xs font-semibold text-pine shadow-2xs transition hover:border-gold hover:bg-gold-soft/40"
          >
            <ArrowLeft size={14} />
            Back to Gift Reveal
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 rounded-full border border-pine/15 bg-white px-4 py-2 text-xs font-semibold text-pine shadow-2xs transition hover:border-gold hover:bg-gold-soft/40"
            >
              <Download size={14} className="text-gold" />
              Download QR PNG
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-pine px-4 py-2 text-xs font-semibold text-snow shadow-sm transition hover:bg-pine-light"
            >
              <Printer size={14} className="text-gold-light" />
              Print Card
            </button>
          </div>
        </div>

        {/* URL Override Helper */}
        <div className="mt-4 rounded-2xl border border-pine/10 bg-white p-4 shadow-2xs">
          <label
            htmlFor="qr-url-input"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-pine/60"
          >
            QR Destination URL (Auto-detects deployed site)
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="qr-url-input"
              type="url"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              className="flex-1 rounded-xl border border-pine/15 bg-snow px-3 py-2 text-xs font-medium text-pine focus:border-gold focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1 rounded-xl border border-pine/15 bg-snow px-3 py-2 text-xs font-semibold text-pine hover:bg-pine/5"
            >
              {copiedUrl ? <Check size={14} /> : <Copy size={14} />}
              {copiedUrl ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-pine/55">
            Open <code className="rounded bg-pine/5 px-1 py-0.5">/qr</code> on
            your deployed Vercel URL to auto-fill it, or paste any URL above
            before printing or screenshotting.
          </p>
        </div>
      </div>

      {/* PRINTABLE GIFT BOX INSERT CARD */}
      <div className="print-card-only mx-auto max-w-md overflow-hidden rounded-[2rem] border-2 border-pine bg-white shadow-[0_24px_60px_-20px_rgba(15,56,42,0.28)]">
        {/* Top Pine & Gold Crest Header */}
        <div className="relative bg-pine px-6 py-7 text-center text-snow">
          <div className="pointer-events-none absolute inset-2.5 rounded-[1.35rem] border border-gold/35" />

          <div className="relative z-10">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
              <Sparkles size={11} />
              <span>{GIFT_CONFIG.holidaySeason}</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-snow">
              {GIFT_CONFIG.qrFrameHeadline}
            </h1>
            <p className="mt-1.5 text-xs text-snow/75">
              Okay, you caught me—this box was just a decoy.
            </p>
          </div>
        </div>

        {/* High-Resolution QR Frame */}
        <div className="px-7 py-8 text-center">
          <div
            ref={qrCanvasWrapperRef}
            className="mx-auto inline-flex flex-col items-center justify-center rounded-3xl border-2 border-gold/55 bg-white p-5 shadow-[0_12px_30px_-14px_rgba(15,56,42,0.22)]"
          >
            <QRCodeCanvas
              value={targetUrl || "https://example.com"}
              size={256}
              bgColor="#FFFFFF"
              fgColor="#0F382A"
              level="H"
              marginSize={2}
              className="h-56 w-56 sm:h-64 sm:w-64"
            />
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
            <Gift size={14} />
            <span>Open Camera &amp; Point</span>
          </div>

          <p className="mt-2 text-sm text-pine/70">
            {GIFT_CONFIG.qrFrameSubline}
          </p>

          <div className="mt-5 border-t border-pine/10 pt-4">
            <p className="truncate font-mono text-[11px] text-pine/45">
              {targetUrl}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
