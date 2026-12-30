import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

const vehiclePhotos = {
  sedan: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=88',
  suv: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=88',
  van: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=88',
};

export default function FleetPage() {
  return (
    <InfoPage
      kicker="THE PEARL LUXE FLEET"
      title="A considered choice for every journey."
      description="From a quiet airport pickup to a group arrival, choose the kind of vehicle that fits your plans. Our team will confirm availability when you enquire."
      heroImage={ugandaImages.kampala.url}
      heroAlt={ugandaImages.kampala.alt}
      heroPlace="Kampala, Uganda"
      heroCreditHref={ugandaImages.kampala.source}
      storyKicker="COMFORT FOR THE ROAD AHEAD"
      storyTitle="The right ride makes a difference."
      storyDescription="Tell us about your route, passenger count and luggage. We’ll help match your journey with a suitable vehicle from our available fleet."
      storyImage={ugandaImages.entebbeHighway.url}
      storyAlt={ugandaImages.entebbeHighway.alt}
      storyCreditHref={ugandaImages.entebbeHighway.source}
      storyPoints={['Choose a preferred vehicle class in the booking form', 'Share passenger and luggage requirements', 'Availability is confirmed by our team']}
      storySide="copy-first"
      cardsTitle="Find your fit."
      cardsDescription="These are the vehicle classes you can request. Specific models depend on availability."
      cards={[
        { title: 'Business Class', description: 'Refined, comfortable transport for airport journeys, meetings and city travel.', image: vehiclePhotos.sedan, imageAlt: 'Premium executive sedan', label: 'EXECUTIVE' },
        { title: 'Luxury SUV', description: 'Extra room for luggage and a relaxed ride on longer journeys.', image: vehiclePhotos.suv, imageAlt: 'Premium SUV for longer journeys', label: 'MORE SPACE' },
        { title: 'Luxury Van', description: 'A considered option for families, groups, visiting guests and delegations.', image: vehiclePhotos.van, imageAlt: 'Passenger van for group travel', label: 'GROUP TRAVEL' },
      ]}
      closingTitle="Tell us what your journey needs."
      ctaLabel="Request a vehicle"
      secondaryLabel="See our services"
    />
  );
}
