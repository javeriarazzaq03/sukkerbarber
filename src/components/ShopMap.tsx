import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BUSINESS, DIRECTIONS_URL } from "@/lib/business";

type MapsApi = {
  maps: {
    Map: new (el: HTMLElement, opts: Record<string, unknown>) => unknown;
    Marker: new (opts: Record<string, unknown>) => unknown;
  };
};

declare global {
  interface Window {
    google?: MapsApi;
    __sukkerMapInit?: () => void;
    gm_authFailure?: () => void;
  }
}

const DARK_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#1e1e1e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#b8b8b8" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#121212" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#2c2c2c" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0d1a24" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
];

export function ShopMap({
  fallbackLabel,
  className = "h-[380px]",
}: {
  fallbackLabel: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] as
      string | undefined;
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"] as
      string | undefined;
    if (!key) {
      setFailed(true);
      return;
    }

    const init = () => {
      const g = window.google;
      if (!g || !ref.current) return;
      const position = { lat: BUSINESS.lat, lng: BUSINESS.lng };
      const map = new g.maps.Map(ref.current, {
        center: position,
        zoom: 17,
        clickableIcons: false,
        mapTypeControl: false,
        streetViewControl: false,
        styles: DARK_STYLE,
      });
      new g.maps.Marker({ position, map, title: BUSINESS.name });
    };

    if (window.google?.maps) {
      init();
      return;
    }
    window.__sukkerMapInit = init;
    // Google calls this when the key is refused; show the directions link instead of its error box.
    window.gm_authFailure = () => setFailed(true);
    if (!document.getElementById("google-maps-js")) {
      const script = document.createElement("script");
      script.id = "google-maps-js";
      script.async = true;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__sukkerMapInit${channel ? `&channel=${channel}` : ""}`;
      script.onerror = () => setFailed(true);
      document.head.appendChild(script);
    }
  }, []);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-center ${className}`}
      >
        <MapPin className="size-7 text-primary" aria-hidden="true" />
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-primary underline underline-offset-4"
        >
          {fallbackLabel}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="region"
      aria-label={`${BUSINESS.name} map`}
      className={`w-full overflow-hidden rounded-2xl border border-border bg-card ${className}`}
    />
  );
}
