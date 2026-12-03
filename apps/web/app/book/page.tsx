"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ActionLink, AddressField, BookingFrame, Button, Choices, Field, RoutePreview, RouteStops, SiteHeader, StatusChip, TripDetails } from "@alammobility/ui/components";
import { mockAddresses } from "./mock-addresses";
import { defaultPickup, PickupWheels } from "./pickup-wheels";
import { BookingMap } from "./booking-map";
import { GoogleAddressField } from "./google-address-field";
import { mapsEnabled, type BookingPlace } from "./google-maps";

const titles = ["Who’s riding?", "Where are you going?", "When should we pick you up?", "Check your ride details"];
const stepSuccess = ["Rider details saved", "Route saved", "Pickup time saved"];
const repeatSubmitDelay = 500;
const riderOptions = [{ value: "self", label: "Book for myself" }, { value: "other", label: "Book for someone else" }];
const initial = { rider: "", name: "", phone: "", pickup: "", destination: "", instructions: "", date: "", time: "" };
type Details = typeof initial;
type Errors = Partial<Record<keyof Details, string>>;
type Stop = "pickup" | "destination";

function isValidPhone(value: string) {
  const phone = value.trim();
  if (!/^(?:\+?1[ .-]?)?(?:\([2-9]\d{2}\)|[2-9]\d{2})[ .-]?[2-9]\d{2}[ .-]?\d{4}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "").slice(-10);
  return digits.slice(1, 3) !== "11" && digits.slice(4, 6) !== "11" && !/^(\d)\1{9}$/.test(digits);
}

export default function BookPage() {
  const [trip, setTrip] = useState(initial);
  const [step, setStep] = useState(0);
  const [editing, setEditing] = useState(false);
  const [returnRide, setReturnRide] = useState(false);
  const [outboundPickup, setOutboundPickup] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const nextSubmitAt = useRef(0);
  const [success, setSuccess] = useState("");
  const [places, setPlaces] = useState<Partial<Record<Stop, BookingPlace>>>({});
  const [routeBeforeEdit, setRouteBeforeEdit] = useState<{
    pickup: string; destination: string; instructions: string; places: typeof places;
  }>();
  const isVerified = (stop: Stop) => mapsEnabled ? Boolean(places[stop]) : mockAddresses.some(option => option.address === trip[stop]);

  const selectPlace = useCallback((stop: Stop, place?: BookingPlace) => {
    setPlaces(current => ({ ...current, [stop]: place }));
    setTrip(current => ({ ...current, [stop]: place?.address ?? "" }));
    setErrors(current => ({ ...current, [stop]: undefined }));
  }, []);

  useEffect(() => {
    if (!submitting) return;
    const timer = window.setTimeout(() => {
      setStep(4);
      setSubmitting(false);
      setSuccess("Demo request received");
    }, 450);
    return () => window.clearTimeout(timer);
  }, [submitting]);

  useEffect(() => {
    if (!success) return;
    const timer = window.setTimeout(() => setSuccess(""), 3200);
    return () => window.clearTimeout(timer);
  }, [success]);

  useEffect(() => {
    if (step > 0 || returnRide) document.getElementById("booking-title")?.focus();
  }, [step, returnRide]);

  function update(key: keyof Details, value: string) {
    setTrip(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: undefined }));
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const now = performance.now();
    if (now < nextSubmitAt.current) return;
    const nextErrors: Errors = {};
    if (step === 0) {
      if (!trip.rider) nextErrors.rider = "Choose who you’re booking for.";
      if (!trip.name.trim()) nextErrors.name = "Enter the rider’s name.";
      if (!isValidPhone(trip.phone)) nextErrors.phone = "Enter a valid Canadian or US number, such as (416) 555-0199.";
    }
    if (step === 1) {
      if (!isVerified("pickup")) nextErrors.pickup = mapsEnabled
        ? "Choose a pickup address or use your current location."
        : "Choose a pickup address from the suggestions.";
      if (!isVerified("destination")) nextErrors.destination = "Choose a destination from the suggestions.";
      else if (trip.pickup === trip.destination || (places.pickup && places.pickup.id === places.destination?.id)) {
        nextErrors.destination = "Choose a destination different from your pickup.";
      }
    }
    if (step === 2) {
      if (new Date(`${trip.date}T${trip.time}`).getTime() <= Date.now()) {
        nextErrors.time = "Choose a date and time in the future.";
      } else if (returnRide && `${trip.date}T${trip.time}` <= outboundPickup) {
        nextErrors.time = "Choose a pickup after your outbound ride.";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSuccess("");
      const first = Object.keys(nextErrors)[0];
      (document.getElementById(first) ?? document.querySelector<HTMLInputElement>('input[name="rider"]'))?.focus();
      return;
    }
    if (step === 3) {
      // Lock before React renders the disabled button.
      nextSubmitAt.current = Infinity;
      setSuccess("");
      setSubmitting(true);
      return;
    }
    nextSubmitAt.current = now + repeatSubmitDelay;
    if (step === 1 && !editing && !trip.time) {
      const pickup = defaultPickup(outboundPickup);
      setTrip(current => ({ ...current, ...pickup }));
    }
    setSuccess(stepSuccess[step]);
    setRouteBeforeEdit(undefined);
    setStep(editing ? 3 : step + 1);
    setEditing(false);
  }

  function edit(index: number) {
    nextSubmitAt.current = 0;
    setSuccess("");
    if (index === 1) {
      setRouteBeforeEdit({ pickup: trip.pickup, destination: trip.destination, instructions: trip.instructions, places });
    }
    setEditing(true);
    setStep(index);
  }

  function startReturn() {
    nextSubmitAt.current = 0;
    setSuccess("");
    setOutboundPickup(`${trip.date}T${trip.time}`);
    setTrip(current => ({ ...current, pickup: current.destination, destination: current.pickup, instructions: "", time: "" }));
    setPlaces(current => ({ pickup: current.destination, destination: current.pickup }));
    setReturnRide(true);
    setStep(1);
  }

  function back() {
    setSuccess("");
    setErrors({});
    if (routeBeforeEdit) {
      const { places: previousPlaces, ...route } = routeBeforeEdit;
      setTrip(current => ({ ...current, ...route }));
      setPlaces(previousPlaces);
      setRouteBeforeEdit(undefined);
    }
    setStep(editing ? 3 : Math.max(0, step - 1));
    setEditing(false);
  }

  const schedule = trip.date && trip.time ? new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeStyle: "short" }).format(new Date(`${trip.date}T${trip.time}`)) : "";
  const canEdit = (step === 3 || step === 4) && !submitting;
  const groups = [
    { title: "Pickup time", lines: [schedule], onEdit: canEdit ? () => edit(2) : undefined },
    { title: "Trip", content: <RouteStops pickup={<><strong>Pickup</strong>{trip.pickup}</>} destination={<><strong>Destination</strong>{trip.destination}</>} />, lines: trip.instructions ? [`Pickup instructions: ${trip.instructions}`] : [], onEdit: canEdit ? () => edit(1) : undefined },
    { title: "Rider and contact", lines: [trip.name, trip.phone], onEdit: canEdit ? () => edit(0) : undefined },
  ];
  const field = (key: keyof Details) => ({ id: key, value: trip[key], error: errors[key], onChange: (event: React.ChangeEvent<HTMLInputElement>) => update(key, event.target.value) });
  const addressField = (key: Stop, label: string) => mapsEnabled ? (
    <GoogleAddressField id={key} label={label} place={places[key]} error={errors[key]} onSelect={selectPlace} />
  ) : (
    <AddressField id={key} label={label} value={trip[key]} options={mockAddresses}
      verified={isVerified(key)} error={errors[key]}
      onChange={value => update(key, value)} onSelect={value => update(key, value)} />
  );
  const route = <RoutePreview
    pickup={isVerified("pickup") ? trip.pickup : ""}
    destination={isVerified("destination") ? trip.destination : ""}
    map={mapsEnabled ? <BookingMap pickup={places.pickup} destination={places.destination} /> : undefined}
  />;

  return <div className="booking-page">
    <SiteHeader name="Alam Mobility" />
    <BookingFrame title={step === 4 ? "Demo request received" : titles[step]}
      progress={step < 4 ? `${returnRide ? "Return ride · " : ""}Step ${step + 1} of 4` : undefined}
      onBack={step > 0 && step < 4 ? back : undefined} aside={route}
      showMobileAside={step >= 2 || Boolean(places.pickup && places.destination)} busy={submitting}>
      {step === 4 ? <>
        <div className="booking-receipt">
          <p>Submitting this demo does not book a ride.</p>
        </div>
        <TripDetails groups={groups} />
        {!returnRide && <p className="booking-intro">Need a ride back? Book it separately when you know your pickup time.</p>}
        <div className="booking-actions">
          <ActionLink href="/">Done</ActionLink>
          {!returnRide && <Button variant="secondary" onClick={startReturn}>Book a return ride</Button>}
        </div>
      </> : <form className="booking-form" onSubmit={advance} noValidate>
        {step === 0 && <>
          <p className="booking-intro">Demo booking. Use sample information.</p>
          <Choices legend="Who’s riding?" name="rider" value={trip.rider} options={riderOptions} onChange={value => update("rider", value)} />
          {errors.rider && <p className="error" role="alert">{errors.rider}</p>}
          {trip.rider && <>
            <Field {...field("name")} label={trip.rider === "self" ? "Your name" : "Rider’s name"} autoComplete={trip.rider === "self" ? "name" : "off"} />
            <Field {...field("phone")} label="Your phone number" type="tel" autoComplete="tel" />
          </>}
        </>}
        {step === 1 && <>
          <RouteStops pickup={addressField("pickup", "Pickup address")} destination={addressField("destination", "Destination address")} />
          <p className="booking-intro">{mapsEnabled ? "Use public locations for this demo." : "Choose from sample addresses for this demo."}</p>
          <Field {...field("instructions")} label="Pickup instructions" placeholder="For example, use the side entrance" optional />
        </>}
        {step === 2 && <PickupWheels date={trip.date} time={trip.time} earliest={outboundPickup.slice(0, 10)}
          error={errors.time} onChange={(key, value) => {
            update(key, value);
            if (key === "date") setErrors(current => ({ ...current, time: undefined }));
          }} />}
        {step === 3 && <>
          <p className="booking-intro">Demo booking. Use sample information.</p>
          <TripDetails groups={groups} />
        </>}
        <div className="booking-action-bar">
          <Button type="submit" className="booking-submit" loading={submitting} loadingLabel="Submitting demo…">{step === 3 ? "Submit demo request" : editing ? "Save changes" : "Continue"}</Button>
        </div>
      </form>}
    </BookingFrame>
    {success && <div key={success} className="booking-success"><StatusChip>{success}</StatusChip></div>}
  </div>;
}
