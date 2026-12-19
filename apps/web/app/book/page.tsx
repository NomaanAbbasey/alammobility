"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ActionLink, BookingFrame, Button, Choices, Field, RoutePreview, RouteStops, SiteHeader, StatusChip, TripDetails } from "@alammobility/ui/components";
import { bookingPhone, quoteEmail } from "../contact-details";
import { brandLogoSrc, name } from "../site-content";
import { defaultPickup, PickupWheels } from "./pickup-wheels";
import { BookingMap } from "./booking-map";
import { GoogleAddressField } from "./google-address-field";
import { mapsEnabled, type BookingPlace } from "./google-maps";

const titles = ["Who’s riding?", "Where are you going?", "When should we pick you up?", "Check your ride details"];
const stepSuccess = ["Rider details saved", "Route saved", "Pickup time saved"];
const repeatSubmitDelay = 500;
const riderOptions = [{ value: "self", label: "For myself" }, { value: "other", label: "For someone else" }, { value: "facility", label: "I’m a facility coordinator" }];
const tripOptions = [{ value: "one-way", label: "One way" }, { value: "round-trip", label: "Round trip" }];
const transportOptions = ["Wheelchair", "Stretcher", "Bariatric wheelchair or stretcher", "Ambulatory", "Help me choose"];
const assistanceOptions = ["Stair chair assistance", "Oxygen support", "Cardiac monitoring", "Family member or caregiver"];
const initial = { rider: "", name: "", phone: "", facility: "", pickup: "", destination: "", instructions: "", date: "", time: "", tripType: "one-way", returnDetails: "", transport: "" };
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
  const [assistance, setAssistance] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const nextSubmitAt = useRef(0);
  const [success, setSuccess] = useState("");
  const [places, setPlaces] = useState<Partial<Record<Stop, BookingPlace>>>({});
  const [routeBeforeEdit, setRouteBeforeEdit] = useState<{
    pickup: string; destination: string; instructions: string; places: typeof places;
  }>();
  const isVerified = (stop: Stop) => mapsEnabled ? Boolean(places[stop]) : Boolean(trip[stop].trim());

  const selectPlace = useCallback((stop: Stop, place?: BookingPlace) => {
    setPlaces(current => ({ ...current, [stop]: place }));
    setTrip(current => ({ ...current, [stop]: place?.address ?? "" }));
    setErrors(current => ({ ...current, [stop]: undefined }));
  }, []);

  useEffect(() => {
    if (!success) return;
    const timer = window.setTimeout(() => setSuccess(""), 3200);
    return () => window.clearTimeout(timer);
  }, [success]);

  useEffect(() => {
    if (step > 0) document.getElementById("booking-title")?.focus();
  }, [step]);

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
      if (trip.rider === "facility" && !trip.facility.trim()) nextErrors.facility = "Enter the facility name.";
    }
    if (step === 1) {
      if (!isVerified("pickup")) nextErrors.pickup = mapsEnabled
        ? "Choose a pickup address or use your current location."
        : "Enter a pickup address.";
      if (!isVerified("destination")) nextErrors.destination = mapsEnabled ? "Choose a destination from the suggestions." : "Enter a destination address.";
      else if (trip.pickup.trim().toLowerCase() === trip.destination.trim().toLowerCase() || (places.pickup && places.pickup.id === places.destination?.id)) {
        nextErrors.destination = "Choose a destination different from your pickup.";
      }
    }
    if (step === 2) {
      if (new Date(`${trip.date}T${trip.time}`).getTime() <= Date.now()) {
        nextErrors.time = "Choose a date and time in the future.";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSuccess("");
      const first = Object.keys(nextErrors)[0];
      (document.getElementById(first) ?? document.querySelector<HTMLInputElement>('input[name="rider"]'))?.focus();
      return;
    }
    nextSubmitAt.current = now + repeatSubmitDelay;
    if (step === 3) {
      setSuccess("");
      setStep(4);
      window.location.href = quoteHref;
      return;
    }
    if (step === 1 && !editing && !trip.time) {
      const pickup = defaultPickup("");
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
  const pickupTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const canEdit = step === 3;
  const returnDetails = trip.tripType === "round-trip" ? trip.returnDetails.trim() || "Please contact me to arrange the return." : "";
  const quoteBody = [
    `Rider: ${trip.name.trim()}`,
    `Callback phone: ${trip.phone.trim()}`,
    trip.rider === "facility" && `Facility: ${trip.facility.trim()}`,
    `Pickup: ${trip.pickup.trim()}`,
    `Destination: ${trip.destination.trim()}`,
    `Pickup date and time: ${trip.date} at ${trip.time} (${pickupTimeZone})`,
    `Trip: ${returnDetails ? "Round trip" : "One way"}`,
    returnDetails && `Return: ${returnDetails}`,
    trip.transport && `Transport: ${trip.transport}`,
    assistance.length > 0 && `Assistance: ${assistance.join(", ")}`,
    trip.instructions.trim() && `Pickup instructions: ${trip.instructions.trim()}`,
  ].filter(Boolean).join("\r\n");
  const quoteHref = `mailto:${quoteEmail}?subject=${encodeURIComponent("Ride quote request")}&body=${encodeURIComponent(quoteBody)}`;
  const groups = [
    { title: "Pickup time", lines: [`${schedule} (${pickupTimeZone})`, returnDetails ? `Round trip: ${returnDetails}` : "One way"], onEdit: canEdit ? () => edit(2) : undefined },
    { title: "Trip", content: <RouteStops pickup={<><strong>Pickup</strong>{trip.pickup}</>} destination={<><strong>Destination</strong>{trip.destination}</>} />, lines: trip.instructions ? [`Pickup instructions: ${trip.instructions}`] : [], onEdit: canEdit ? () => edit(1) : undefined },
    { title: "Rider and contact", lines: [trip.name, trip.phone, ...(trip.rider === "facility" ? [trip.facility] : [])], onEdit: canEdit ? () => edit(0) : undefined },
    { title: "Transport and assistance", lines: [trip.transport || "To be discussed with dispatch", ...assistance], onEdit: canEdit ? () => edit(2) : undefined },
  ];
  const field = (key: keyof Details) => ({ id: key, value: trip[key], error: errors[key], onChange: (event: React.ChangeEvent<HTMLInputElement>) => update(key, event.target.value) });
  const addressField = (key: Stop, label: string) => mapsEnabled ? (
    <GoogleAddressField id={key} label={label} place={places[key]} error={errors[key]} onSelect={selectPlace} />
  ) : (
    <Field {...field(key)} label={label} maxLength={200} />
  );
  const route = <RoutePreview
    pickup={isVerified("pickup") ? trip.pickup : ""}
    destination={isVerified("destination") ? trip.destination : ""}
    map={mapsEnabled ? <BookingMap pickup={places.pickup} destination={places.destination} /> : undefined}
  />;

  return <div className="booking-page">
    <SiteHeader name={name} logoSrc={brandLogoSrc} />
    <BookingFrame title={step === 4 ? "Send your quote request" : titles[step]}
      progress={step < 4 ? `Step ${step + 1} of 4` : undefined}
      onBack={step > 0 && step < 4 ? back : undefined} aside={route}
      showMobileAside={step >= 2 || Boolean(places.pickup && places.destination)}>
      {step === 4 ? <>
        <div className="booking-receipt">
          <p>Send the draft from your email app to request a quote. Your ride is confirmed once dispatch confirms availability and you accept the quote.</p>
        </div>
        <TripDetails groups={groups} />
        <div className="booking-actions">
          <ActionLink href={quoteHref}>Open Email Draft</ActionLink>
          <Button variant="secondary" onClick={back}>Review Ride Details</Button>
        </div>
      </> : <form className="booking-form" onSubmit={advance} noValidate>
        {step === 0 && <>
          <Choices legend="Who’s riding?" name="rider" value={trip.rider} options={riderOptions} onChange={value => update("rider", value)} />
          {errors.rider && <p className="error" role="alert">{errors.rider}</p>}
          {trip.rider && <>
            <Field {...field("name")} label={trip.rider === "self" ? "Your name" : "Rider’s name"} autoComplete={trip.rider === "self" ? "name" : "off"} maxLength={100} />
            <Field {...field("phone")} label="Your phone number" type="tel" autoComplete="tel" />
            {trip.rider === "facility" && <Field {...field("facility")} label="Facility name" autoComplete="organization" maxLength={100} />}
          </>}
        </>}
        {step === 1 && <>
          <RouteStops pickup={addressField("pickup", "Pickup address")} destination={addressField("destination", "Destination address")} />
          <p className="booking-intro">Call <a className="underline" href={bookingPhone.href}>{bookingPhone.label}</a> to arrange cross-border transfers.</p>
          <Field {...field("instructions")} label="Pickup instructions" placeholder="For example, use the side entrance" maxLength={180} optional />
        </>}
        {step === 2 && <>
          <p className="booking-intro">Pickup time ({pickupTimeZone})</p>
          <PickupWheels date={trip.date} time={trip.time} earliest=""
          error={errors.time} onChange={(key, value) => {
            update(key, value);
            if (key === "date") setErrors(current => ({ ...current, time: undefined }));
          }} />
          <Choices legend="Trip type" name="tripType" options={tripOptions} value={trip.tripType} onChange={value => update("tripType", value)} />
          {trip.tripType === "round-trip" && <Field {...field("returnDetails")} label="Return date and time or wait-and-return request" maxLength={140} optional />}
          <div className="field">
            <label htmlFor="transport">Primary transport type (optional)</label>
            <select id="transport" className="w-full min-h-11 rounded-lg border border-border bg-white px-3" value={trip.transport} onChange={event => update("transport", event.target.value)}>
              <option value="">Select transport type</option>
              {transportOptions.map(option => <option key={option}>{option}</option>)}
            </select>
          </div>
          <fieldset className="grid gap-2">
            <legend className="mb-2 font-semibold">Additional assistance (optional)</legend>
            {assistanceOptions.map(option => <label key={option} className="flex min-h-10 items-center gap-2">
              <input type="checkbox" checked={assistance.includes(option)} onChange={event => {
                const checked = event.target.checked;
                setAssistance(current => checked ? [...current, option] : current.filter(value => value !== option));
              }} />
              {option}
            </label>)}
          </fieldset>
        </>}
        {step === 3 && <>
          <p className="booking-intro">Request a Quote opens a draft addressed to {quoteEmail}. Send it from your email app. We reply to online quote requests within 15 minutes.</p>
          <TripDetails groups={groups} />
        </>}
        <div className="booking-action-bar">
          <Button type="submit" className="booking-submit">{step === 3 ? "Request a Quote" : editing ? "Save changes" : "Continue"}</Button>
        </div>
      </form>}
    </BookingFrame>
    {success && <div key={success} className="booking-success"><StatusChip>{success}</StatusChip></div>}
  </div>;
}
