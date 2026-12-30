import { notFound } from 'next/navigation';
import InfoPage from '../../components/InfoPage';
import { ugandaImages } from '../../lib/uganda-images';

const pages = {
  'airport-transfers': {
    kicker: 'AIRPORT TRANSFERS',
    title: 'A smoother arrival in Uganda.',
    description: 'Move between Entebbe International Airport and your hotel, home or meeting with a private chauffeur arranged around your flight and plans.',
    heroImage: ugandaImages.entebbeApproach.url,
    heroAlt: ugandaImages.entebbeApproach.alt,
    heroPlace: 'Arriving in Entebbe',
    heroCreditHref: ugandaImages.entebbeApproach.source,
    storyKicker: 'FROM ARRIVALS TO YOUR DOOR',
    storyTitle: 'Land, meet, and settle in.',
    storyDescription: 'Share your flight details and destination in advance. Our team will coordinate the pickup with you, so you know where to meet and what to expect.',
    storyImage: ugandaImages.entebbe.url,
    storyAlt: ugandaImages.entebbe.alt,
    storyCreditHref: ugandaImages.entebbe.source,
    storyPoints: ['Airport and hotel transfers', 'Pickup details coordinated ahead of time', 'Private journeys for arrivals and departures'],
    cardsTitle: 'The arrival is part of the journey.',
    cardsDescription: 'A clear plan helps make the first and last leg of your Uganda visit feel easier.',
    cards: [
      { title: 'Meet with confidence', description: 'Agree on a pickup point and the best way to recognise your chauffeur before you land.', image: ugandaImages.entebbeApproach.url, imageAlt: ugandaImages.entebbeApproach.alt, imageCreditHref: ugandaImages.entebbeApproach.source, label: 'ENTEBBE ARRIVALS' },
      { title: 'Room for your plans', description: 'Tell us your destination, luggage needs and preferred timing when you request a transfer.', image: ugandaImages.entebbe.url, imageAlt: ugandaImages.entebbe.alt, imageCreditHref: ugandaImages.entebbe.source, label: 'YOUR DESTINATION' },
      { title: 'Departures, too', description: 'Arrange a return pickup from Kampala, Entebbe or another address across the region.', image: ugandaImages.entebbeHighway.url, imageAlt: ugandaImages.entebbeHighway.alt, imageCreditHref: ugandaImages.entebbeHighway.source, label: 'THE ROAD AHEAD' },
    ],
    closingTitle: 'Start your Uganda journey well.',
    ctaLabel: 'Arrange an airport transfer',
  },
  'hourly-hire': {
    kicker: 'HOURLY & FULL-DAY HIRE',
    title: 'Your day, at your pace.',
    description: 'Keep a dedicated chauffeur close for meetings, appointments, errands or a day exploring Kampala and the surrounding area.',
    heroImage: ugandaImages.kampala.url,
    heroAlt: ugandaImages.kampala.alt,
    heroPlace: 'Kampala, Uganda',
    heroCreditHref: ugandaImages.kampala.source,
    storyKicker: 'ONE CHAUFFEUR, YOUR ITINERARY',
    storyTitle: 'More room between the stops.',
    storyDescription: 'Tell us where the day starts, how long you need the vehicle and which stops matter. We’ll help shape a practical plan with you.',
    storyImage: ugandaImages.kampalaMall.url,
    storyAlt: ugandaImages.kampalaMall.alt,
    storyCreditHref: ugandaImages.kampalaMall.source,
    storyPoints: ['Plan multiple stops in one request', 'Set the pickup time and preferred duration', 'Useful for meetings, errands and days out'],
    cardsTitle: 'Make the day work for you.',
    cardsDescription: 'Flexible private transport keeps your attention on the day, not the next ride.',
    cards: [
      { title: 'Meetings across town', description: 'Coordinate a pickup and a sequence of stops for a focused workday.', image: ugandaImages.kampala.url, imageAlt: ugandaImages.kampala.alt, imageCreditHref: ugandaImages.kampala.source, label: 'KAMPALA' },
      { title: 'Time for the in-between', description: 'Keep your chauffeur close while you take care of appointments and errands.', image: ugandaImages.kampalaMall.url, imageAlt: ugandaImages.kampalaMall.alt, imageCreditHref: ugandaImages.kampalaMall.source, label: 'YOUR STOPS' },
      { title: 'A little farther out', description: 'Share an out-of-town itinerary and we’ll help plan a comfortable day on the road.', image: ugandaImages.lyantondeRoad.url, imageAlt: ugandaImages.lyantondeRoad.alt, imageCreditHref: ugandaImages.lyantondeRoad.source, label: 'BEYOND THE CITY' },
    ],
    closingTitle: 'Keep the day moving at your pace.',
    ctaLabel: 'Plan a chauffeur day',
    ctaHref: '/?service=hourly#book',
    storySide: 'copy-first' as const,
  },
  'city-to-city': {
    kicker: 'CITY-TO-CITY',
    title: 'The road between destinations.',
    description: 'Travel privately between Kampala, Entebbe, Jinja and other destinations across Uganda, with a pickup and arrival arranged around you.',
    heroImage: ugandaImages.lyantondeRoad.url,
    heroAlt: ugandaImages.lyantondeRoad.alt,
    heroPlace: 'Lyantonde District, Uganda',
    heroCreditHref: ugandaImages.lyantondeRoad.source,
    storyKicker: 'UGANDA, DOOR TO DOOR',
    storyTitle: 'Make the journey part of the plan.',
    storyDescription: 'Choose your pickup and destination, then let us know about timing, luggage and any stops you’d like to make along the way.',
    storyImage: ugandaImages.bundibugyo.url,
    storyAlt: ugandaImages.bundibugyo.alt,
    storyCreditHref: ugandaImages.bundibugyo.source,
    storyPoints: ['Private point-to-point travel', 'Pickup and destination of your choice', 'Longer routes coordinated with our local team'],
    cardsTitle: 'Go where your plans take you.',
    cardsDescription: 'From a quick transfer to a longer drive, we’ll help coordinate the details before you set off.',
    cards: [
      { title: 'Kampala to Entebbe', description: 'Arrange a direct connection between the capital and the airport or lakeshore.', image: ugandaImages.entebbeHighway.url, imageAlt: ugandaImages.entebbeHighway.alt, imageCreditHref: ugandaImages.entebbeHighway.source, label: 'KAMPALA · ENTEBBE' },
      { title: 'A day in Jinja', description: 'Plan a comfortable journey east for a riverside stay, visit or special occasion.', image: ugandaImages.jinjaNile.url, imageAlt: ugandaImages.jinjaNile.alt, imageCreditHref: ugandaImages.jinjaNile.source, label: 'EASTERN UGANDA' },
      { title: 'Further afield', description: 'Ask our team about timing and coordination for a route beyond the main towns.', image: ugandaImages.bundibugyo.url, imageAlt: ugandaImages.bundibugyo.alt, imageCreditHref: ugandaImages.bundibugyo.source, label: 'THE OPEN ROAD' },
    ],
    closingTitle: 'Tell us where the road leads.',
    ctaLabel: 'Arrange a city-to-city journey',
  },
  'boat-hire': {
    kicker: 'PRIVATE BOAT HIRE',
    title: 'See Lake Victoria from the water.',
    description: 'Arrange a private boat and captain for a relaxed lake escape, a celebration or a route planned around your day.',
    heroImage: ugandaImages.lakeVictoria.url,
    heroAlt: ugandaImages.lakeVictoria.alt,
    heroPlace: 'Lake Victoria, Uganda',
    heroCreditHref: ugandaImages.lakeVictoria.source,
    storyKicker: 'A DIFFERENT PACE',
    storyTitle: 'A day on the lake, made yours.',
    storyDescription: 'Share your group size, preferred departure point and the kind of outing you have in mind. Our team will help coordinate the details.',
    storyImage: ugandaImages.entebbe.url,
    storyAlt: ugandaImages.entebbe.alt,
    storyCreditHref: ugandaImages.entebbe.source,
    storyPoints: ['Private boat hire with a captain', 'Plan a relaxed outing or special occasion', 'Departure and itinerary discussed in advance'],
    cardsTitle: 'Make space for the water.',
    cardsDescription: 'A private lake outing can be as easy-going or as celebratory as you want it to be.',
    cards: [
      { title: 'Your group, your boat', description: 'Tell us how many guests are coming and we’ll discuss a suitable arrangement.', image: ugandaImages.lakeVictoria.url, imageAlt: ugandaImages.lakeVictoria.alt, imageCreditHref: ugandaImages.lakeVictoria.source, label: 'LAKE VICTORIA' },
      { title: 'A moment worth marking', description: 'Plan a birthday, a small celebration or simply a different way to spend the day.', image: ugandaImages.entebbe.url, imageAlt: ugandaImages.entebbe.alt, imageCreditHref: ugandaImages.entebbe.source, label: 'A SPECIAL DAY' },
      { title: 'Details, thoughtfully handled', description: 'Coordinate timing, departure point and any requests with our local team.', image: ugandaImages.entebbeApproach.url, imageAlt: ugandaImages.entebbeApproach.alt, imageCreditHref: ugandaImages.entebbeApproach.source, label: 'PLAN AHEAD' },
    ],
    closingTitle: 'Let’s plan your time on the lake.',
    ctaLabel: 'Ask about boat hire',
    ctaHref: '/?service=boat-hire#book',
    storySide: 'copy-first' as const,
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export default async function ServiceDetail({ params }: { params: { slug: string } }) {
  const page = pages[params.slug as keyof typeof pages];
  if (!page) notFound();
  return <InfoPage {...page} />;
}
