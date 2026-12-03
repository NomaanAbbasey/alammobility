export const mapsEnabled = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
export const deviceLocationId = "device-location";

export type BookingPlace = {
  id: string;
  address: string;
  location: google.maps.LatLngLiteral;
};

let loading: Promise<void> | undefined;
let authorizationFailed = false;

export function onMapsAuthorizationFailure(callback: () => void) {
  window.addEventListener("maps-authorization-failed", callback);
  return () => window.removeEventListener("maps-authorization-failed", callback);
}

export function loadGoogleMaps() {
  if (authorizationFailed) return Promise.reject(new Error("Google Maps authorization failed."));
  loading ??= new Promise<void>((resolve, reject) => {
    const callback = "alamMobilityMapsReady";
    const callbacks: Window & Partial<Record<typeof callback | "gm_authFailure", () => void>> = window;
    const script = document.createElement("script");
    const timeout = window.setTimeout(fail, 15000);

    function fail() {
      window.clearTimeout(timeout);
      delete callbacks[callback];
      script.remove();
      loading = undefined;
      reject(new Error("Google Maps could not be loaded."));
    }

    callbacks[callback] = () => {
      window.clearTimeout(timeout);
      delete callbacks[callback];
      resolve();
    };
    callbacks.gm_authFailure = () => {
      authorizationFailed = true;
      reject(new Error("Google Maps authorization failed."));
      window.dispatchEvent(new Event("maps-authorization-failed"));
    };
    const url = new URL("https://maps.googleapis.com/maps/api/js");
    url.search = new URLSearchParams({
      key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
      loading: "async",
      callback,
      v: "weekly",
    }).toString();
    script.src = url.href;
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  });
  return loading;
}
