"use client";

import { useEffect, useRef, useState } from "react";
import { deviceLocationId, loadGoogleMaps, onMapsAuthorizationFailure, type BookingPlace } from "./google-maps";

const toronto = { lat: 43.6532, lng: -79.3832 };

export function BookingMap({ pickup, destination }: { pickup?: BookingPlace; destination?: BookingPlace }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const [mapError, setMapError] = useState(false);
  const [routeStatus, setRouteStatus] = useState<"idle" | "loading" | "unavailable" | "denied">("idle");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let cancelled = false;
    let line: google.maps.Polyline | undefined;
    let locationDot: google.maps.Circle | undefined;
    let resize: ResizeObserver | undefined;
    const stopListening = onMapsAuthorizationFailure(() => setMapError(true));

    async function render() {
      let Polyline: typeof google.maps.Polyline;
      try {
        await loadGoogleMaps();
        const maps = await google.maps.importLibrary("maps") as google.maps.MapsLibrary;
        const { Map, Circle } = maps;
        Polyline = maps.Polyline;
        if (cancelled || !element) return;
        map.current ??= new Map(element, {
          center: toronto,
          zoom: 11,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          gestureHandling: "cooperative",
        });
        map.current.setCenter(pickup?.location ?? destination?.location ?? toronto);
        map.current.setZoom(pickup || destination ? 14 : 11);
        const deviceStop = [pickup, destination].find(place => place?.id === deviceLocationId);
        if (deviceStop) {
          locationDot = new Circle({
            map: map.current,
            center: deviceStop.location,
            radius: 35,
            strokeColor: "#fff",
            strokeWeight: 2,
            fillColor: "#2454dc",
            fillOpacity: 1,
            clickable: false,
          });
        }
        setMapError(false);
        setRouteStatus("idle");
      } catch {
        if (!cancelled) setMapError(true);
        return;
      }

      if (!pickup || !destination || pickup.id === destination.id) return;
      setRouteStatus("loading");
      try {
        const { Route } = await google.maps.importLibrary("routes") as google.maps.RoutesLibrary;
        if (cancelled) return;
        const { routes } = await Route.computeRoutes({
          origin: pickup.location,
          destination: destination.location,
          travelMode: "DRIVING",
          fields: ["path", "viewport"],
        });
        if (cancelled || !map.current) return;
        const route = routes?.[0];
        if (!route?.path?.length) throw new Error("No driving route");
        line = new Polyline({
          map: map.current,
          path: route.path.map(({ lat, lng }) => ({ lat, lng })),
          strokeColor: "#2454dc",
          strokeOpacity: 1,
          strokeWeight: 5,
        });
        const viewport = route.viewport;
        if (viewport && element) {
          const fit = () => map.current?.fitBounds(viewport, 32);
          if (element.clientWidth && element.clientHeight) fit();
          else {
            resize = new ResizeObserver(() => {
              if (!element.clientWidth || !element.clientHeight) return;
              fit();
              resize?.disconnect();
            });
            resize.observe(element);
          }
        }
        setRouteStatus("idle");
      } catch (error) {
        if (cancelled) return;
        const code = error instanceof Error && "code" in error ? error.code : undefined;
        setRouteStatus(code === "PERMISSION_DENIED" || code === "REQUEST_DENIED" ? "denied" : "unavailable");
      }
    }

    void render();
    return () => {
      cancelled = true;
      stopListening();
      locationDot?.setMap(null);
      resize?.disconnect();
      line?.setMap(null);
    };
  }, [attempt, pickup, destination]);

  return <>
    <div ref={container} className="h-[340px] bg-brand-50 max-[760px]:h-[185px]" aria-label="Google Maps route preview" hidden={mapError} />
    {mapError && <p className="px-6 py-4 text-sm text-muted" role="status">Map unavailable. Your selected stops are listed in the booking details.</p>}
    {routeStatus === "loading" && <p className="px-6 py-4 text-sm text-muted" role="status">Finding a driving route…</p>}
    {(routeStatus === "denied" || routeStatus === "unavailable") && <div className="px-6 py-2 text-sm text-muted">
      <p role="status">{routeStatus === "denied"
        ? "Google Maps denied access to driving directions."
        : "Couldn’t draw a driving route between these stops."}</p>
      <button type="button" className="min-h-11 font-semibold text-brand-700 underline"
        onClick={() => setAttempt(current => current + 1)}>Retry route</button>
    </div>}
  </>;
}
