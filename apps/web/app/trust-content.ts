export type FacilityLogo = {
  name: string;
  logoSrc: string;
};

type TeamProfile = {
  name: string;
  role: string;
  bio: string;
  photoSrc?: string;
};

type Testimonial = {
  quote: string;
  attribution: string;
  sourceUrl?: string;
};

export const trustContent: {
  facilityLogos: readonly FacilityLogo[];
  teamProfiles: readonly TeamProfile[];
  testimonials: readonly Testimonial[];
} = {
  facilityLogos: [],
  teamProfiles: [],
  testimonials: [],
};
