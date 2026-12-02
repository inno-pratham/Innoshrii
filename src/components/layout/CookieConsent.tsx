"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, ShieldCheck, Sliders, ChevronLeft } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  // Granular Preferences
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [functionalEnabled, setFunctionalEnabled] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    try {
      const consent = localStorage.getItem("innoshri_cookie_consent");
      if (!consent) {
        // Show unobtrusive corner toast after 1.5s
        timer = setTimeout(() => setVisible(true), 1500);
      } else {
        const prefs = localStorage.getItem("innoshri_cookie_prefs");
        if (prefs) {
          const parsed = JSON.parse(prefs);
          setAnalyticsEnabled(Boolean(parsed.analytics));
          setFunctionalEnabled(Boolean(parsed.functional));
        }
      }
    } catch {}

    const handleOpenPreferences = () => {
      setShowPreferences(true);
      setVisible(true);
    };

    window.addEventListener("open_cookie_preferences", handleOpenPreferences);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("open_cookie_preferences", handleOpenPreferences);
    };
  }, []);

  const savePreferences = (analytics: boolean, functional: boolean) => {
    try {
      localStorage.setItem("innoshri_cookie_consent", "customized");
      localStorage.setItem(
        "innoshri_cookie_prefs",
        JSON.stringify({
          necessary: true,
          analytics,
          functional,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {}
    setVisible(false);
    setShowPreferences(false);
  };

  const handleAcceptAll = () => {
    setAnalyticsEnabled(true);
    setFunctionalEnabled(true);
    savePreferences(true, true);
  };

  const handleDeclineOptional = () => {
    setAnalyticsEnabled(false);
    setFunctionalEnabled(false);
    savePreferences(false, false);
  };

  if (!visible) return null;

  return (
    /* Floating non-blocking corner notification card (Zero backdrop, zero screen freeze) */
    <div className="fixed bottom-20 right-3 sm:bottom-6 sm:right-20 z-40 max-w-[400px] w-[calc(100vw-1.5rem)] pointer-events-none">
      <div className="pointer-events-auto bg-[#031723]/95 backdrop-blur-xl text-white border border-slate-700/80 rounded-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] animate-in fade-in slide-in-from-bottom-4 duration-300">
        
        {/* VIEW 1: COMPACT BANNER */}
        {!showPreferences ? (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#0066ff]/20 text-[#61aaff] flex items-center justify-center shrink-0 border border-[#0066ff]/40">
                  <Cookie className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-tight flex items-center gap-1.5">
                    <span>Privacy &amp; Cookies</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDeclineOptional}
                aria-label="Dismiss cookie notice"
                className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
              We use essential cookies for core functionality and optional telemetry to optimize performance. See our{" "}
              <Link
                href="/privacy-policy"
                className="text-[#61aaff] hover:underline font-medium"
              >
                Privacy Policy
              </Link>.
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-4 pt-2 border-t border-slate-800/80">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="bg-[#0066ff] hover:bg-[#0052cc] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={handleDeclineOptional}
                className="bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-full transition-colors cursor-pointer border border-white/10"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="text-slate-400 hover:text-[#61aaff] text-xs px-2 py-1.5 transition-colors cursor-pointer flex items-center gap-1"
              >
                <Sliders className="w-3 h-3" />
                <span>Customize</span>
              </button>
            </div>
          </div>
        ) : (
          /* VIEW 2: EXPANDED INLINE PREFERENCES (Inside the card, no screen freeze) */
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <button
                type="button"
                onClick={() => setShowPreferences(false)}
                className="flex items-center gap-1 text-xs text-[#61aaff] hover:text-white font-medium cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Cookie Preferences
              </h4>
              <button
                type="button"
                onClick={() => {
                  setShowPreferences(false);
                  setVisible(false);
                }}
                aria-label="Close cookie preferences"
                className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-3 space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {/* Category 1: Strictly Necessary */}
              <div className="p-3 bg-slate-900/90 border border-slate-800/90 rounded-xl flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-white">Necessary</span>
                    <span className="text-[9px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1 py-0.2 rounded">
                      Active
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    Security, authentication &amp; core functions.
                  </p>
                </div>
                <div className="w-8 h-4 bg-emerald-600 rounded-full flex items-center justify-end px-0.5 shrink-0 opacity-80 cursor-not-allowed">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
              </div>

              {/* Category 2: Performance */}
              <div className="p-3 bg-slate-900/90 border border-slate-800/90 rounded-xl flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-white">Performance</span>
                    <span className="text-[9px] font-bold uppercase bg-blue-500/20 text-[#61aaff] border border-blue-500/30 px-1 py-0.2 rounded">
                      Optional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    Telemetry metrics &amp; latency diagnostics.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                  className={`w-9 h-5 rounded-full flex items-center px-0.5 shrink-0 transition-colors cursor-pointer ${
                    analyticsEnabled ? "bg-[#0066ff] justify-end" : "bg-slate-700 justify-start"
                  }`}
                >
                  <div className="w-3.5 h-3.5 bg-white rounded-full shadow" />
                </button>
              </div>

              {/* Category 3: Functional */}
              <div className="p-3 bg-slate-900/90 border border-slate-800/90 rounded-xl flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-white">Preferences</span>
                    <span className="text-[9px] font-bold uppercase bg-blue-500/20 text-[#61aaff] border border-blue-500/30 px-1 py-0.2 rounded">
                      Optional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    Stores localized UI settings &amp; presets.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFunctionalEnabled(!functionalEnabled)}
                  className={`w-9 h-5 rounded-full flex items-center px-0.5 shrink-0 transition-colors cursor-pointer ${
                    functionalEnabled ? "bg-[#0066ff] justify-end" : "bg-slate-700 justify-start"
                  }`}
                >
                  <div className="w-3.5 h-3.5 bg-white rounded-full shadow" />
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleDeclineOptional}
                className="text-xs text-slate-400 hover:text-white px-2 py-1 transition-colors cursor-pointer"
              >
                Reject Optional
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => savePreferences(analyticsEnabled, functionalEnabled)}
                  className="bg-[#0066ff] hover:bg-[#0052cc] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="bg-white/10 hover:bg-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer border border-white/15"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
