import { ugandaImages } from './uganda-images';

export const roadVehicleOptions = [
  {
    value: 'business-class',
    title: 'Business Class',
    shortDescription: 'Executive sedan',
    description: 'Refined comfort for meetings, airport arrivals and everyday city travel.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=88',
    imageAlt: 'Premium executive sedan',
    label: 'EXECUTIVE',
  },
  {
    value: 'luxury-suv',
    title: 'Luxury SUV',
    shortDescription: 'More space',
    description: 'Extra room for luggage and a relaxed ride on longer journeys.',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=88',
    imageAlt: 'Premium SUV for longer journeys',
    label: 'MORE SPACE',
  },
  {
    value: 'luxury-van',
    title: 'Luxury Van',
    shortDescription: 'Group travel',
    description: 'A considered option for families, groups, visiting guests and delegations.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=88',
    imageAlt: 'Passenger van for group travel',
    label: 'GROUP TRAVEL',
  },
] as const;

export const boatVehicleOption = {
  value: 'private-boat',
  title: 'Private boat',
  shortDescription: 'Lake Victoria',
  description: 'Explore Lake Victoria with a private captain and a route shaped around your plans.',
  image: ugandaImages.lakeVictoria.url,
  imageAlt: ugandaImages.lakeVictoria.alt,
  label: 'ON THE WATER',
} as const;

export const allVehicleOptions = [...roadVehicleOptions, boatVehicleOption] as const;

export type VehicleClass = (typeof allVehicleOptions)[number]['value'];
