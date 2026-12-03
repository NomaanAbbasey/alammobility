"use client";

import { useEffect, useRef, useState } from "react";
import { deviceLocationId, loadGoogleMaps, onMapsAuthorizationFailure, type BookingPlace } from "./google-maps";

export function GoogleAddressField({ id, label, place, error, onSelect }: {
  id: "pickup" | "destination";
  label: string;
  place?: BookingPlace;
  error?: string;
  onSelect: (id: "pickup" | "destination", place?: BookingPlace) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const locationRequest = useRef<AbortController | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "selecting" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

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
          locationRequest.current?.abort();
          locationRequest.current = null;
          setLocating(false);
          setLocationError("");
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

  useEffect(() => () => locationRequest.current?.abort(), []);

  function findCurrentLocation() {
    if (locationRequest.current) return;
    if (!navigator.geolocation) {
      setLocationError("Current location is unavailable. Search for a pickup address instead.");
      return;
    }

    const request = new AbortController();
    locationRequest.current = request;
    setLocationError("");
    setLocating(true);

    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (request.signal.aborted) return;
      locationRequest.current = null;
      setLocating(false);
      onSelect(id, {
        id: deviceLocationId,
        address: "Current location",
        location: { lat: coords.latitude, lng: coords.longitude },
      });
    }, error => {
      if (request.signal.aborted) return;
      locationRequest.current = null;
      setLocating(false);
      setLocationError(error.code === error.PERMISSION_DENIED
        ? "Location access was blocked. Allow it in your browser or search for an address."
        : "We couldn’t find your location. Try again or search for an address.");
    }, { enableHighAccuracy: true, timeout: 10000 });
  }

  return <div className="address-field grid min-w-0 gap-1.5">
    <div id={id + "-label"} className="text-sm font-semibold">{label}</div>
    {place ? <div className="flex flex-wrap items-center justify-between gap-x-3 rounded-lg border border-border px-3">
      <span className="min-w-0 max-w-full wrap-anywhere py-2">{place.address}</span>
      <button id={id} type="button" className="min-h-11 text-sm font-semibold text-brand-700 underline"
        aria-label={`Change ${label.toLowerCase()}`} onClick={() => { setStatus("loading"); onSelect(id); }}>Change</button>
    </div> : <>
      <div id={id} ref={host} className="google-address-widget" role="group" tabIndex={-1} aria-labelledby={id + "-label"}
        aria-describedby={error ? id + "-error" : undefined} />
      {status === "loading" && <p className="text-sm text-muted" role="status">Loading address search…</p>}
      {status === "selecting" && <p className="text-sm text-muted" role="status">Checking address…</p>}
      {status === "error" && <p className="text-sm text-error" role="status">
        Address search is unavailable.{" "}
        <button type="button" className="min-h-11 underline" onClick={() => { setStatus("loading"); setAttempt(current => current + 1); }}>Try again</button>
      </p>}
      {id === "pickup" && <>
        <button type="button" disabled={locating || status === "selecting"} aria-busy={locating}
          className="min-h-11 justify-self-start text-sm font-semibold text-brand-700 underline disabled:cursor-not-allowed disabled:opacity-60"
          onClick={findCurrentLocation}>{locating ? "Finding your location…" : "Use my current location"}</button>
        {locationError && <p className="error" role="status">{locationError}</p>}
      </>}
    </>}
    {error && <p className="error" id={id + "-error"} role="alert">{error}</p>}
  </div>;
}
