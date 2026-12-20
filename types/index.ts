import type { IconType } from "react-icons";
export type QuickLink = {
  title: string;
  url: string;
};

export type EventCategory =
  | "Music"
  | "Technology"
  | "Business"
  | "Arts & Culture"
  | "Food & Drink"
  | "Sports";

export type EventStatus = "active" | "expired" | "inactive";

export type ReservationStatus = "held" | "confirmed" | "cancelled" | "expired";

export interface Reservation {
  id: string;
  reservationNumber: string;
  eventId: string;
  event: string;
  ticketTypeId: string;
  ticketType: string;
  email: string;
  quantity: number;
  status: ReservationStatus;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface TicketType {
  id: string;
  eventId: string;
  event: string;
  name: string;
  price: number;
  currency: string;
  quantity: number;
  reservations: Reservation[];
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  startsAt: string | null;
  expiresAt: string | null;
  location: string | null;
  imageUrl: string | null;
  status: EventStatus;
  ticketTypes: TicketType[];
  reservations: Reservation[];
  createdAt: string;
  updatedAt: string;
}

export type EventsResponse = Event[];

export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink extends FooterLink {
  icon: IconType;
}

export type AccountType = "individual" | "business";

export interface SignupValues {
  accountType: AccountType | "";
  location: string;
  firstName: string;
  middleName: string;
  lastName: string;
  organizationName: string;
  email: string;
  password: string;
  confirmPassword: string;
  how: string;
}

export interface SigninValues {
  email: string;
  password: string;
}
export interface SidebarNavItem {
  id: string;
  title: string;
  url: string;
  icon?: IconType;
  description?: string;
  badge?: IconType | string;
  btnIcon?: IconType;
  children?: SidebarNavItem[];
  filter?: boolean;
  action?: {
    title: string;
    url: string;
  };
  role?: string
}

//   for event creation 


export interface EventSocialLinks {
  facebook?: string;
  xTwitter?: string;
  instagram?: string;
  websiteUrl?: string;

}

export interface LineupSocialLink {
  platform: string;
  url: string;
}

export interface LineupMember {
  name: string;
  description: string;
  role: string;
  image: File | null;
  socialLinks: LineupSocialLink[];
}

export interface EventFormValues {
  eventName: string;
  eventDescription: string;
  eventCountry: string;
  eventLocation: string;
  eventFormat: string;
  eventCategories: string[];
  eventSchedule: string;
  eventTimeZone: string;

  startDate: string;
  startTime: string;
  startPeriod: string;

  endDate: string;
  endTime: string;
  endPeriod: string;

  lineupTitle: string;
  lineup: LineupMember[];

  socialDetails: EventSocialLinks;
}

export interface BoxOfficeValues {
  boxOfficeTitle: string;
  boxOfficeDescription: string;
  boxOfficeCustomUrl: string;
  boxOfficeImage: File | null ;
  boxOfficeSocialDetails: EventSocialLinks;
}