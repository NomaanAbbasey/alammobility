import Image from "next/image";
import { Journey, RouteStops } from "@alammobility/ui/components";
import { InfoPage } from "../info-page";

const chapters = [
  {
    id: "rider", label: "Rider", title: "Start with who’s riding.",
    body: "Enter the rider’s name and a callback number. Facility coordinators can also enter the facility name.",
    visual: <div className="journey-example"><span>For myself</span><span>For someone else</span><span>I’m a facility coordinator</span></div>,
  },
  {
    id: "pickup", label: "Pickup", title: "Choose where and when.",
    body: "Enter the pickup and destination addresses, then choose a pickup date and time. Add a note if there’s a specific entrance to use.",
    visual: <div className="journey-example"><RouteStops pickup="Pickup address" destination="Destination address" /></div>,
  },
  {
    id: "review", label: "Review", title: "Check your ride details.",
    body: "Choose One way or Round trip and add any assistance you need. For a round trip, include your return time or ask about wait-and-return service. Review the details before selecting Request a Quote.",
    visual: <Image className="journey-photo" src="/vehicle/side-entry.webp" alt="Side entrance and step of the accessible van" width={1200} height={900} unoptimized />,
  },
  {
    id: "confirmation", label: "Confirmation", title: "Send your request and confirm your ride.",
    body: "Send the draft from your email app to info@alamsmobility.com. Dispatch will reply with a quote within 15 minutes. Your ride is booked once you accept the quote and dispatch confirms availability.",
  },
];

export default function HowItWorks() {
  return <InfoPage title="How booking works" intro="From your first pickup to the ride home, here’s how to schedule wheelchair-accessible transportation." wide>
    <Journey chapters={chapters} label="Booking journey" />
  </InfoPage>;
}
