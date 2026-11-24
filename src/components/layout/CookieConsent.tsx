"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, ShieldCheck, Check, Sliders, ChevronRight } from "lucide-react";

export default function CookieConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  // Granular Preferences
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [functionalEnabled, setFunctionalEnabled] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    try {
      const consent = localStorage.getItem("innoshri_cookie_consent");
      if (!consent) {
        timer = setTimeout(() => setBannerVisible(true), 1200);
      } else {
        const prefs = localStorage.getItem("innoshri_cookie_prefs");
        if (prefs) {
          const parsed = JSON.parse(prefs);
          setAnalyticsEnabled(Boolean(parsed.analytics));
          setFunctionalEnabled(Boolean(parsed.functional));
        }
      }
    } catch {}

    const handleOpenModal = () => {
      setModalVisible(true);
    };

    window.addEventListener("open_cookie_preferences", handleOpenModal);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("open_cookie_preferences", handleOpenModal);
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
    setBannerVisible(false);
    setModalVisible(false);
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

  return (
    <>
      {/* FLOATING COMPACT BANNER (No corner rounding) */}
      {bannerVisible && !modalVisible && (
        <div className="fixed bottom-0 sm:bottom-6 left-0 sm:left-6 right-0 sm:right-auto sm:max-w-[480px] z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="bg-[#031723]/95 backdrop-blur-md text-white border border-slate-700/80 rounded-none p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-none bg-[#0066ff]/20 text-[#61aaff] flex items-center justify-center shrink-0 border border-[#0066ff]/30 mt-0.5">
                <Cookie className="w-5 h-5" />
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white tracking-tight flex items-center gap-1.5">
                  <span>We value your privacy</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  We use essential cookies to operate our platform and optional telemetry to improve reliability and user experience. Learn more in our{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#61aaff] hover:underline font-medium"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/terms-of-service"
                    className="text-[#61aaff] hover:underline font-medium"
                  >
                    Terms of Service
                  </Link>.
                </p>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="bg-[#0066ff] hover:bg-[#0052cc] text-white text-xs font-semibold px-5 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    Accept All
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalVisible(true)}
                    className="bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer border border-white/10 flex items-center gap-1.5"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Customize</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDeclineOptional}
                    className="text-slate-400 hover:text-white text-xs px-2 py-1 transition-colors cursor-pointer"
                  >
                    Essential Only
                  </button>
                </div>
              </div>

              <button
                onClick={handleDeclineOptional}
                aria-label="Dismiss cookie notice"
                className="text-slate-400 hover:text-white p-1 rounded-none transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAILED PREFERENCES MODAL (Enable / Disable toggles, No corner rounding) */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#031723] text-white max-w-lg w-full border border-slate-700/80 rounded-none shadow-2xl p-6 sm:p-8 relative">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0066ff]/20 text-[#61aaff] flex items-center justify-center border border-[#0066ff]/40">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    Cookie &amp; Telemetry Preferences
                  </h3>
                  <p className="text-xs text-slate-400">
                    Control data collection across your ResilBiz-AI sessions
                  </p>
                </div>
              </div>
              <button
                onClick={() => setModalVisible(false)}
                className="text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Toggles */}
            <div className="py-6 space-y-4">
              {/* Category 1: Strictly Necessary */}
              <div className="p-4 bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">Strictly Necessary Cookies</span>
                    <span className="text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5">
                      Always Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Required for core system functions, authentication tokens, CSRF protection, and multi-tenant security isolation. These cannot be disabled.
                  </p>
                </div>
                <div className="w-10 h-5 bg-emerald-600 rounded-full flex items-center justify-end px-1 shrink-0 opacity-80 cursor-not-allowed">
                  <div className="w-3.5 h-3.5 bg-white rounded-full" />
                </div>
              </div>

              {/* Category 2: Performance & Analytics */}
              <div className="p-4 bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">Performance &amp; Diagnostics</span>
                    <span className="text-[10px] font-bold uppercase bg-blue-500/20 text-[#61aaff] border border-blue-500/30 px-1.5 py-0.5">
                      Optional
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Anonymously tracks application response times and telemetry metrics to identify latency spikes and improve real-time dashboard responsiveness.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                  className={`w-11 h-6 rounded-full flex items-center px-1 shrink-0 transition-colors cursor-pointer ${
                    analyticsEnabled ? "bg-[#0066ff] justify-end" : "bg-slate-700 justify-start"
                  }`}
                >
                  <div className="w-4 h-4 bg-white rounded-full shadow" />
                </button>
              </div>

              {/* Category 3: Functional Preferences */}
              <div className="p-4 bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">Functional Preferences</span>
                    <span className="text-[10px] font-bold uppercase bg-blue-500/20 text-[#61aaff] border border-blue-500/30 px-1.5 py-0.5">
                      Optional
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Stores localized UI settings, facility map presets, and session customizations across subsequent visits.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFunctionalEnabled(!functionalEnabled)}
                  className={`w-11 h-6 rounded-full flex items-center px-1 shrink-0 transition-colors cursor-pointer ${
                    functionalEnabled ? "bg-[#0066ff] justify-end" : "bg-slate-700 justify-start"
                  }`}
                >
                  <div className="w-4 h-4 bg-white rounded-full shadow" />
                </button>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleDeclineOptional}
                className="w-full sm:w-auto text-xs text-slate-400 hover:text-white py-2 px-3 transition-colors cursor-pointer text-center"
              >
                Reject Optional
              </button>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => savePreferences(analyticsEnabled, functionalEnabled)}
                  className="flex-1 sm:flex-none bg-white/10 hover:bg-white/15 text-white text-xs font-semibold px-4 py-2.5 rounded-full border border-white/20 transition-colors cursor-pointer"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none bg-[#0066ff] hover:bg-[#0052cc] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
