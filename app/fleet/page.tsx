import InfoPage from '../components/InfoPage';
import { allVehicleOptions } from '../lib/fleet-vehicles';
import { ugandaImages } from '../lib/uganda-images';

export default function FleetPage() {
  return (
    <InfoPage
      kicker="THE PEARL LUXE FLEET"
      title="A considered choice for every journey."
      description="From a quiet airport pickup to a private lake trip, choose the kind of vehicle that fits your plans. Our team will confirm availability when you enquire."
      heroImage={ugandaImages.kampala.url}
      heroAlt={ugandaImages.kampala.alt}
      heroPlace="Kampala, Uganda"
      heroCreditHref={ugandaImages.kampala.source}
      storyKicker="ROAD OR WATER, YOUR WAY"
      storyTitle="The right choice makes a difference."
      storyDescription="Tell us about your route, passenger count and luggage. We’ll help match your journey with a suitable car or boat from our available fleet."
      storyImage={ugandaImages.entebbeHighway.url}
      storyAlt={ugandaImages.entebbeHighway.alt}
      storyCreditHref={ugandaImages.entebbeHighway.source}
      storyPoints={['Choose a preferred car or boat in the booking form', 'Share passenger and luggage requirements', 'Availability is confirmed by our team']}
      storySide="copy-first"
      cardsTitle="Find your fit."
      cardsDescription="Choose a preferred vehicle type. Specific cars and boat availability are confirmed by our team."
      cards={allVehicleOptions.map(({ title, description, image, imageAlt, label }) => ({
        title,
        description,
        image,
        imageAlt,
        label,
      }))}
      closingTitle="Tell us what your journey needs."
      ctaLabel="Request a vehicle"
      secondaryLabel="See our services"
    />
  );
}
