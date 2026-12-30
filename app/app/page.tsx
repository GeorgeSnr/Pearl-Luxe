import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

export default function AppInfoPage() {
  return (
    <InfoPage
      kicker="PEARL LUXE IN YOUR POCKET"
      title="Your journeys, a little closer."
      description="Our mobile app is in the works. Register your interest and we’ll share updates when there’s more to tell."
      heroImage={ugandaImages.entebbeApproach.url}
      heroAlt={ugandaImages.entebbeApproach.alt}
      heroPlace="Arriving in Uganda"
      heroCreditHref={ugandaImages.entebbeApproach.source}
      storyKicker="ON OUR ROADMAP"
      storyTitle="A simpler way to keep travel details together."
      storyDescription="We’re exploring a convenient mobile experience for Pearl Luxe guests. Sign up for updates and tell us what would make it genuinely useful to you."
      storyImage={ugandaImages.kampala.url}
      storyAlt={ugandaImages.kampala.alt}
      storyCreditHref={ugandaImages.kampala.source}
      storyPoints={['Keep upcoming journey details together', 'Find pickup information when you need it', 'Receive useful updates about your plans']}
      storySide="copy-first"
      cardsTitle="Made for the way you travel."
      cardsDescription="The app is not available yet. These are some of the things we hope to make easier for guests."
      cards={[
        { title: 'Journey details', description: 'Keep pickup times, locations and other useful information in one place.', image: ugandaImages.kampalaMall.url, imageAlt: ugandaImages.kampalaMall.alt, imageCreditHref: ugandaImages.kampalaMall.source, label: 'YOUR ITINERARY' },
        { title: 'Driver information', description: 'Find the important details for your scheduled journey with less searching.', image: ugandaImages.entebbe.url, imageAlt: ugandaImages.entebbe.alt, imageCreditHref: ugandaImages.entebbe.source, label: 'PICKUP DETAILS' },
        { title: 'Updates and receipts', description: 'A more convenient way to follow up on a completed trip and stay informed.', image: ugandaImages.lyantondeRoad.url, imageAlt: ugandaImages.lyantondeRoad.alt, imageCreditHref: ugandaImages.lyantondeRoad.source, label: 'STAY IN THE LOOP' },
      ]}
      closingTitle="Be the first to hear when it’s ready."
      ctaLabel="Register your interest"
      ctaHref="mailto:hello@pearlluxe.ug?subject=Pearl%20Luxe%20app%20early%20access"
    />
  );
}
