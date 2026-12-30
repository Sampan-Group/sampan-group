"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { FiCheckCircle, FiDownload, FiLoader, FiLock, FiX } from "react-icons/fi";

export type BrochureTheme = "metro-square" | "express-inn" | "trade-emporium" | "condominium";

export interface BrochureDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  brochureId: string;
  projectName: string;
  tagline?: string;
  description?: string;
  highlights?: string[];
  image: string;
  theme?: BrochureTheme;
}

const THEME_STYLES: Record<
  BrochureTheme,
  {
    panelBg: string;
    accentText: string;
    accentBg: string;
    accentHover: string;
    badgeBg: string;
    focusBorder: string;
  }
> = {
  "metro-square": {
    panelBg: "bg-[#0C281E]",
    accentText: "text-[#A5D8BA]",
    accentBg: "bg-[#006344]",
    accentHover: "hover:bg-[#004D33]",
    badgeBg: "bg-[#006344]",
    focusBorder: "focus:border-[#006344]",
  },
  "express-inn": {
    panelBg: "bg-[#10212C]",
    accentText: "text-[#FFB511]",
    accentBg: "bg-[#007CBA]",
    accentHover: "hover:bg-[#006496]",
    badgeBg: "bg-[#007CBA]",
    focusBorder: "focus:border-[#007CBA]",
  },
  "trade-emporium": {
    panelBg: "bg-[#0A1F2D]",
    accentText: "text-[#B99A68]",
    accentBg: "bg-[#006291]",
    accentHover: "hover:bg-[#0077B0]",
    badgeBg: "bg-[#006291]",
    focusBorder: "focus:border-[#006291]",
  },
  condominium: {
    panelBg: "bg-[#14232E]",
    accentText: "text-[#A5D8BA]",
    accentBg: "bg-[#1E4D3B]",
    accentHover: "hover:bg-[#16392C]",
    badgeBg: "bg-[#1E4D3B]",
    focusBorder: "focus:border-[#1E4D3B]",
  },
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

function trackBrochureEvent(
  kind: "lead" | "download",
  projectName: string,
  brochureId: string
) {
  if (typeof window === "undefined") return;

  if (kind === "lead") {
    window.fbq?.("track", "Lead", {
      content_name: projectName,
      content_category: "Brochure Lead",
      content_ids: [brochureId],
    });
    window.gtag?.("event", "generate_lead", {
      event_category: "Brochure",
      event_label: projectName,
    });
    window.dataLayer?.push({
      event: "brochure_lead_submit",
      project: projectName,
      brochureId,
    });
  } else {
    window.fbq?.("trackCustom", "BrochureDownload", {
      content_name: projectName,
      content_ids: [brochureId],
    });
    window.gtag?.("event", "file_download", {
      file_name: `${brochureId}.pdf`,
      event_category: "Brochure",
      event_label: projectName,
    });
    window.dataLayer?.push({
      event: "brochure_download",
      project: projectName,
      brochureId,
    });
  }
}

export default function BrochureDownloadModal({
  isOpen,
  onClose,
  brochureId,
  projectName,
  tagline = "Official Project Brochure",
  description = "Complete the brief form to unlock the project brochure PDF with floor plans, specifications and key details.",
  highlights = [],
  image,
  theme = "metro-square",
}: BrochureDownloadModalProps) {
  const titleId = useId();
  const nameInputId = useId();
  const phoneInputId = useId();
  const emailInputId = useId();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const submittingRef = useRef(false);

  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [unlockedDownload, setUnlockedDownload] = useState<{
    url: string;
    filename: string;
  } | null>(null);

  const styles = THEME_STYLES[theme];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Manage focus, Escape key, focus trap, and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      if (!unlockedDownload) {
        nameInputRef.current?.focus();
      } else {
        dialogRef.current?.querySelector<HTMLElement>("[data-brochure-download]")?.focus();
      }
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose, unlockedDownload]);

  if (!mounted || !isOpen) return null;

  const triggerProtectedDownload = (url: string, filename: string) => {
    trackBrochureEvent("download", projectName, brochureId);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || pending || unlockedDownload) return;

    submittingRef.current = true;
    setPending(true);
    setError("");

    try {
      const res = await fetch("/api/brochure-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brochureId,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          website,
          sourcePage: window.location.pathname,
        }),
      });

      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success || typeof result?.downloadUrl !== "string") {
        throw new Error(
          typeof result?.error === "string"
            ? result.error
            : "Unable to unlock the brochure. Please check your details and try again."
        );
      }

      trackBrochureEvent("lead", projectName, brochureId);
      const downloadInfo = {
        url: result.downloadUrl as string,
        filename: (result.filename as string) || `${brochureId}.pdf`,
      };
      setUnlockedDownload(downloadInfo);
      triggerProtectedDownload(downloadInfo.url, downloadInfo.filename);
    } catch (err) {
      setError(
        err instanceof Error && !(err instanceof TypeError)
          ? err.message
          : "Network error. Please check your connection and try again."
      );
    } finally {
      submittingRef.current = false;
      setPending(false);
    }
  };

  return createPortal(
    <div
      onClick={onClose}
      data-lenis-prevent
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#F7F6F2] text-[#103D32] shadow-2xl border border-[#DCE5DF]"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close brochure download dialog"
          className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#103D32] shadow-sm hover:bg-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006344]"
        >
          <FiX className="text-lg" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[44fr_56fr]">
          {/* Left Column: Project Imagery & Information */}
          <div className={`relative flex flex-col justify-between ${styles.panelBg} text-white`}>
            <div className="relative h-44 sm:h-52 lg:h-56 w-full overflow-hidden">
              <img
                src={image}
                alt={projectName}
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              />
              <p
                className={`absolute bottom-3 left-5 right-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${styles.accentText}`}
              >
                {tagline}
              </p>
            </div>

            <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <h3 id={titleId} className="text-2xl font-semibold tracking-tight text-white">
                  {projectName}
                </h3>
                <p className="text-sm leading-relaxed text-white/80">{description}</p>
              </div>

              {highlights.length > 0 && (
                <ul className="space-y-2 border-t border-white/15 pt-4 text-xs text-white/85">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <FiCheckCircle
                        className={`shrink-0 text-sm ${styles.accentText}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Lead Capture Form / Unlocked State */}
          <div className="bg-white p-6 sm:p-8 lg:p-9 flex flex-col justify-center">
            {unlockedDownload ? (
              <div className="py-6 space-y-5 text-center sm:text-left">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2EC] text-[#006344]">
                  <FiCheckCircle className="text-2xl" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-semibold text-[#103D32]">
                    Your Brochure Is Downloading
                  </h4>
                  <p className="text-sm leading-relaxed text-[#5C6862]">
                    Thank you, <span className="font-semibold text-[#103D32]">{name}</span>. Your
                    PDF download has started automatically.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <button
                    type="button"
                    data-brochure-download
                    onClick={onClose}
                    className={`inline-flex w-full sm:w-auto items-center justify-center rounded-lg ${styles.accentBg} ${styles.accentHover} px-7 py-3 text-sm font-semibold text-white transition-colors cursor-pointer`}
                  >
                    Done
                  </button>

                  <a
                    href={unlockedDownload.url}
                    download={unlockedDownload.filename}
                    onClick={() => trackBrochureEvent("download", projectName, brochureId)}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#006344] hover:text-[#103D32] underline underline-offset-4 transition-colors"
                  >
                    <FiDownload className="text-sm" aria-hidden="true" />
                    <span>Didn&apos;t start? Download PDF again</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" aria-busy={pending}>
                <div className="space-y-1 mb-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#006344]">
                    Download Project Brochure
                  </p>
                  <h4 className="text-xl font-semibold text-[#103D32]">
                    Enter your details to access the PDF
                  </h4>
                </div>

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={nameInputId}
                    className="block text-xs font-semibold uppercase tracking-wider text-[#103D32]"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id={nameInputId}
                    name="name"
                    type="text"
                    required
                    disabled={pending}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className={`h-12 w-full rounded-lg border border-[#C6D4C9] bg-[#F7F6F2] px-4 text-sm text-[#103D32] placeholder:text-[#5C6862]/65 transition-colors focus:bg-white focus:outline-none ${styles.focusBorder}`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={phoneInputId}
                    className="block text-xs font-semibold uppercase tracking-wider text-[#103D32]"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id={phoneInputId}
                    name="phone"
                    type="tel"
                    required
                    disabled={pending}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className={`h-12 w-full rounded-lg border border-[#C6D4C9] bg-[#F7F6F2] px-4 text-sm text-[#103D32] placeholder:text-[#5C6862]/65 transition-colors focus:bg-white focus:outline-none ${styles.focusBorder}`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={emailInputId}
                    className="block text-xs font-semibold uppercase tracking-wider text-[#103D32]"
                  >
                    Email Address <span className="font-normal text-[#5C6862]">(Optional)</span>
                  </label>
                  <input
                    id={emailInputId}
                    name="email"
                    type="email"
                    disabled={pending}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={`h-12 w-full rounded-lg border border-[#C6D4C9] bg-[#F7F6F2] px-4 text-sm text-[#103D32] placeholder:text-[#5C6862]/65 transition-colors focus:bg-white focus:outline-none ${styles.focusBorder}`}
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className={`mt-1 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg ${styles.accentBg} ${styles.accentHover} px-6 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer`}
                >
                  {pending ? (
                    <FiLoader className="text-base animate-spin" aria-hidden="true" />
                  ) : (
                    <FiDownload className="text-base" aria-hidden="true" />
                  )}
                  <span>{pending ? "Unlocking Brochure..." : "Unlock & Download PDF"}</span>
                </button>

                <p className="flex items-start gap-2 pt-1 text-[11px] leading-relaxed text-[#5C6862]">
                  <FiLock className="mt-0.5 shrink-0 text-xs text-[#006344]" aria-hidden="true" />
                  <span>
                    By submitting, you agree to be contacted by Sampan Group regarding{" "}
                    {projectName}. Your details are kept confidential and never shared with third
                    parties.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
