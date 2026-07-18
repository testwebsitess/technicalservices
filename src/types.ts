export type ServiceCategory = 'AC' | 'Electrical' | 'Plumbing' | 'Generator' | 'Appliance';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  longDesc: string;
  inclusions: string[];
  startingPrice: number; // PKR
  iconName: string; // Lucide icon name
  image: string;
}

export interface Technician {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  certifications: string[];
  bio: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  rating: number;
  reviewText: string;
  serviceReceived: string;
  date: string;
}

export interface BookingForm {
  name: string;
  phone: string;
  serviceType: string;
  address: string;
  area: string;
  preferredDate: string;
  preferredTime: string;
  isEmergency: boolean;
  notes: string;
}

export interface ServiceArea {
  city: string;
  areas: string[];
}
