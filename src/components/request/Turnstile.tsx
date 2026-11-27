// src/components/request/Turnstile.tsx
"use client";

import { useEffect, useRef } from "react";

interface TurnstileProps {
  onToken: (token: string) => void;
  onError?: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
          size?: "invisible" | "normal" | "compact";
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
    onloadTurnstileCallback?: () => void;
  }
}

export function Turnstile({ onToken, onError }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);
  const onErrorRef = useRef(onError);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    onTokenRef.current = onToken;
    onErrorRef.current = onError;
  });

  const reportedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    // If no site key is provided (e.g. during dev/preview), skip turnstile gracefully
    if (!siteKey) {
      if (reportedTokenRef.current !== "dev-turnstile-token") {
        reportedTokenRef.current = "dev-turnstile-token";
        onTokenRef.current("dev-turnstile-token");
      }
      return;
    }

    let active = true;

    function renderWidget() {
      if (!active || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current) return;

      try {
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey!,
          size: "invisible",
          callback: (token: string) => {
            if (active && reportedTokenRef.current !== token) {
              reportedTokenRef.current = token;
              onTokenRef.current(token);
            }
          },
          "error-callback": () => {
            if (active && onErrorRef.current) onErrorRef.current();
          },
          "expired-callback": () => {
            if (active && reportedTokenRef.current !== "") {
              reportedTokenRef.current = "";
              onTokenRef.current("");
            }
          },
        });
      } catch (e) {
        console.warn("Turnstile render error:", e);
      }
    }

    if (window.turnstile) {
      renderWidget();
    } else {
      const scriptId = "cf-turnstile-script";
      if (!document.getElementById(scriptId)) {
        window.onloadTurnstileCallback = () => {
          renderWidget();
        };
        const script = document.createElement("script");
        script.id = scriptId;
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      } else {
        const interval = setInterval(() => {
          if (window.turnstile) {
            clearInterval(interval);
            renderWidget();
          }
        }, 100);
        return () => clearInterval(interval);
      }
    }

    return () => {
      active = false;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {}
        widgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  if (!siteKey) return null;

  return <div ref={containerRef} className="hidden" aria-hidden="true" />;
}
