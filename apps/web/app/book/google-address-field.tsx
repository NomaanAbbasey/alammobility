"use client";

import { useEffect, useRef, useState } from "react";
import { loadGoogleMaps, onMapsAuthorizationFailure, type BookingPlace } from "./google-maps";

export function GoogleAddressField({ id, label, place, error, onSelect }: {
  id: "pickup" | "destination";
  label: string;
  place?: BookingPlace;
  error?: string;
  onSelect: (id: "pickup" | "destination", place?: BookingPlace) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "selecting" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = host.current;
    if (!container) return;

    const controller = new AbortController();
    const { signal } = controller;
    const stopListening = onMapsAuthorizationFailure(() => setStatus("error"));

    async function mount() {
      try {
        await loadGoogleMaps();
        const { PlaceAutocompleteElement } = await google.maps.importLibrary("places") as google.maps.PlacesLibrary;
        if (signal.aborted) return;
        const input = new PlaceAutocompleteElement({
          includedRegionCodes: ["ca"],
          locationBias: { center: { lat: 43.6532, lng: -79.3832 }, radius: 30000 },
          placeholder: "Search for an address",
        });
        input.setAttribute("aria-label", label);
        input.addEventListener("gmp-error", () => setStatus("error"), { signal });
        let selection = 0;
        input.addEventListener("gmp-select", async event => {
          const request = ++selection;
          const selected = (event as google.maps.places.PlacePredictionSelectEvent).placePrediction.toPlace();
          setStatus("selecting");
          try {
            await selected.fetchFields({ fields: ["formattedAddress", "location"] });
            if (signal.aborted || request !== selection) return;
            if (!selected.formattedAddress || !selected.location) throw new Error("Address details missing");
            onSelect(id, { id: selected.id, address: selected.formattedAddress, location: selected.location.toJSON() });
          } catch {
            if (!signal.aborted && request === selection) setStatus("error");
          }
        }, { signal });
        container?.replaceChildren(input);
        setStatus("ready");
      } catch {
        if (!signal.aborted) setStatus("error");
      }
    }

    void mount();
    return () => {
      controller.abort();
      stopListening();
      container.replaceChildren();
    };
  }, [attempt, id, label, onSelect, place]);

  return <div className="address-field grid min-w-0 gap-1.5">
    <div id={id + "-label"} className="text-sm font-semibold">{label}</div>
    {place ? <div className="flex flex-wrap items-center justify-between gap-x-3 rounded-lg border border-border px-3">
      <span className="wrap-anywhere py-2">{place.address}</span>
      <button id={id} type="button" className="min-h-11 text-sm font-semibold text-brand-700 underline"
        aria-label={`Change ${label.toLowerCase()}`} onClick={() => { setStatus("loading"); onSelect(id); }}>Change</button>
    </div> : <>
      <div id={id} ref={host} role="group" tabIndex={-1} aria-labelledby={id + "-label"}
        aria-describedby={error ? id + "-error" : undefined} />
      {status === "loading" && <p className="text-sm text-muted" role="status">Loading address search…</p>}
      {status === "selecting" && <p className="text-sm text-muted" role="status">Checking address…</p>}
      {status === "error" && <p className="text-sm text-error" role="status">
        Address search is unavailable.{" "}
        <button type="button" className="min-h-11 underline" onClick={() => { setStatus("loading"); setAttempt(current => current + 1); }}>Try again</button>
      </p>}
    </>}
    {error && <p className="error" id={id + "-error"} role="alert">{error}</p>}
  </div>;
}
