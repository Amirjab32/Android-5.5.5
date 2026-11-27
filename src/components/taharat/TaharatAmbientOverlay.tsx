import { useEffect, useState } from "react";
import {
  TAHARAT_CHANGED_EVENT,
  TaharatStatus,
  TaharatStore,
} from "@/lib/taharat";
import { useThemeStyles } from "@/lib/useThemeStyles";

export default function TaharatAmbientOverlay() {
  const { isDark } = useThemeStyles();
  const [status, setStatus] = useState<TaharatStatus>(() => TaharatStore.getCurrentStatus());

  useEffect(() => {
    const syncStatus = () => {
      setStatus(TaharatStore.getCurrentStatus());
    };

    window.addEventListener(TAHARAT_CHANGED_EVENT, syncStatus);
    window.addEventListener("focusflow-data-changed", syncStatus);
    window.addEventListener("focusflow-db-synced", syncStatus);

    return () => {
      window.removeEventListener(TAHARAT_CHANGED_EVENT, syncStatus);
      window.removeEventListener("focusflow-data-changed", syncStatus);
      window.removeEventListener("focusflow-db-synced", syncStatus);
    };
  }, []);

  if (status === "pak") {
    const cornerAlpha = isDark ? 0.032 : 0.028;
    const cornerGradient = (pos: string) =>
      `radial-gradient(circle at ${pos}, rgba(16, 185, 129, ${cornerAlpha}) 0%, rgba(16, 185, 129, 0.01) 8%, transparent 16%)`;

    return (
      <div
        aria-hidden="true"
        data-testid="taharat-ambient-overlay"
        data-taharat-status="pak"
        className="fixed inset-0 pointer-events-none select-none z-[60] transition-opacity duration-500"
        style={{
          backgroundImage: [
            cornerGradient("0% 0%"),
            cornerGradient("100% 0%"),
            cornerGradient("0% 100%"),
            cornerGradient("100% 100%"),
          ].join(", "),
          boxShadow: isDark
            ? "inset 0 0 0 1px rgba(16, 185, 129, 0.36), inset 0 0 4px rgba(16, 185, 129, 0.04)"
            : "inset 0 0 0 1px rgba(5, 150, 105, 0.36), inset 0 0 4px rgba(16, 185, 129, 0.04)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      data-testid="taharat-ambient-overlay"
      data-taharat-status="janabat"
      className="fixed inset-0 pointer-events-none select-none z-[60]"
    >
      {/* Persistent inner red perimeter tint (10-15% edge opacity, safe center contrast) */}
      <div
        className="absolute inset-0 taharat-janabat-pulse"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at center, transparent 46%, rgba(225, 29, 72, 0.065) 76%, rgba(244, 63, 94, 0.145) 100%)"
            : "radial-gradient(ellipse at center, transparent 46%, rgba(225, 29, 72, 0.06) 76%, rgba(225, 29, 72, 0.14) 100%)",
          boxShadow: isDark
            ? "inset 0 0 72px rgba(244, 63, 94, 0.15), inset 0 0 0 2px rgba(244, 63, 94, 0.34)"
            : "inset 0 0 64px rgba(225, 29, 72, 0.14), inset 0 0 0 2px rgba(225, 29, 72, 0.32)",
        }}
      />
    </div>
  );
}
