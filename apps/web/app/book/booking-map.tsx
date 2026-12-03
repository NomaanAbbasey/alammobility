"use client";

import { useEffect, useRef, useState } from "react";
import { deviceLocationId, loadGoogleMaps, onMapsAuthorizationFailure, type BookingPlace } from "./google-maps";

const toronto = { lat: 43.6532, lng: -79.3832 };

export function BookingMap({ pickup, destination }: { pickup?: BookingPlace; destination?: BookingPlace }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const [mapError, setMapError] = useState(false);
  const [routeError, setRouteError] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let cancelled = false;
    let lines: google.maps.Polyline[] = [];
    let locationDot: google.maps.Circle | undefined;
    let resize: ResizeObserver | undefined;
    const stopListening = onMapsAuthorizationFailure(() => setMapError(true));

    async function render() {
      try {
        await loadGoogleMaps();
        const { Map, Circle } = await google.maps.importLibrary("maps") as google.maps.MapsLibrary;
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
        setRouteError(false);
      } catch {
        if (!cancelled) setMapError(true);
        return;
      }

      if (!pickup || !destination || pickup.id === destination.id) return;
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
        lines = route.createPolylines();
        for (const line of lines) line.setMap(map.current);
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
      } catch {
        if (!cancelled) setRouteError(true);
      }
    }

    void render();
    return () => {
      cancelled = true;
      stopListening();
      locationDot?.setMap(null);
      resize?.disconnect();
      for (const line of lines) line.setMap(null);
    };
  }, [pickup, destination]);

  return <>
    <div ref={container} className="h-[340px] bg-brand-50 max-[760px]:h-[185px]" aria-label="Google Maps route preview" hidden={mapError} />
    {mapError && <p className="px-6 py-4 text-sm text-muted" role="status">Map unavailable. Your selected stops are listed in the booking details.</p>}
    {routeError && <p className="px-6 py-4 text-sm text-muted" role="status">A driving route is unavailable for these stops.</p>}
  </>;
}
