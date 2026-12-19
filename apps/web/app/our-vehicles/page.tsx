import Image from "next/image";
import { Disclosure, VehicleGallery } from "@alammobility/ui/components";
import { InfoPage } from "../info-page";
import { safetyStandards, vehicleCapacity } from "../site-content";

function vehiclePhoto(file: string, alt: string, height = 900) {
  return <Image src={`/vehicle/${file}.webp`} alt={alt} width={1200} height={height} unoptimized />;
}

const additionalPhotos = [
  ["side-entry", "Side entrance", "Passenger doors and boarding step on the side of the van"],
  ["ramp-controls", "Ramp and door controls", "Switches labelled for opening the door and extending or retracting the ramp"],
  ["front-view", "Front view", "Accessible van viewed from the front"],
  ["front-angle", "Front and passenger side", "Three-quarter view of the van from the passenger side"],
  ["rear-view", "Rear view", "Closed rear doors with a wheelchair accessibility sign"],
  ["rear-seating", "Seating from the rear", "Seatbacks and floor rails seen through the open rear doors"],
  ["front-entry", "Front passenger entrance", "Open front door and step into the driver's cabin"],
  ["driver-cabin", "Driver’s cabin", "Driver seat, steering wheel and dashboard from the open door"],
  ["dashboard", "Dashboard", "Centre dashboard screen and climate controls"],
  ["driver-controls", "Driver controls", "Steering wheel and instrument cluster"],
  ["interior-latch", "Interior latch", "Interior lever marked turn to lock"],
  ["interior-compartment", "Interior compartment", "Open compartment beside the boarding area"],
];

const items = [
  {
    title: "Side-entry ramp",
    description: "The accessible van has a ramp for boarding. If your pickup has more than one entrance, tell us where to meet you in the pickup instructions.",
    media: vehiclePhoto("lift-interior", "Interior view of the side doors and yellow boarding equipment", 1600),
  },
  {
    title: "Wheelchairs and stretchers",
    description: "You can book a ride without selecting a vehicle or entering wheelchair dimensions.",
    media: vehiclePhoto("passenger-cabin", "Passenger seats, clear floor space and wheelchair securement rails"),
  },
  ...additionalPhotos.map(([file, title, alt]) => ({ title, media: vehiclePhoto(file, alt) })),
];

export default function OurVehicles() {
  return <InfoPage title="Our accessible van" intro={`Our van accommodates ${vehicleCapacity}.`} wide>
    <VehicleGallery items={items} lead={<>
      <figure className="vehicle-photo">
        <Image src="/vehicle/alam-mobility-van-corrected.webp" alt="Red and white Alam Mobility wheelchair-accessible van" width={1444} height={1089} unoptimized />
      </figure>
      <div className="vehicle-safety">
        <Disclosure id="safety-compliance" title="Safety & Compliance">
          <ul className="grid gap-4 sm:grid-cols-2">
            {safetyStandards.map(({ title, description }) => (
              <li key={title}>
                <h3 className="mb-1 text-base leading-snug font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed">{description}</p>
              </li>
            ))}
          </ul>
        </Disclosure>
      </div>
    </>} />
  </InfoPage>;
}
