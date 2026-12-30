import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

export default function AccountPage() {
  return (
    <InfoPage
      kicker="GUEST ACCOUNT"
      title="Your Pearl Luxe account is coming soon."
      description="Guest account sign-in is not available yet. You can still arrange a journey with our booking form or contact the team for help."
      heroImage={ugandaImages.kampalaMall.url}
      heroAlt={ugandaImages.kampalaMall.alt}
      heroPlace="Kampala, Uganda"
      heroCreditHref={ugandaImages.kampalaMall.source}
      storyKicker="HERE WHEN YOU NEED US"
      storyTitle="Your plans don’t have to wait."
      storyDescription="Until guest accounts are available, our local team can help with a new inquiry, a change to your plans or travel for your organisation."
      storyImage={ugandaImages.entebbeApproach.url}
      storyAlt={ugandaImages.entebbeApproach.alt}
      storyCreditHref={ugandaImages.entebbeApproach.source}
      storyPoints={['Request a new journey online', 'Email us if plans change', 'Coordinate business bookings with our team']}
      cardsTitle="How we can help today."
      cardsDescription="Guest sign-in is not live yet. Choose the option that best fits your plans and we’ll take it from there."
      cards={[
        { title: 'Book a journey', description: 'Share your pickup, destination, date and time in our booking form.', image: ugandaImages.lyantondeRoad.url, imageAlt: ugandaImages.lyantondeRoad.alt, imageCreditHref: ugandaImages.lyantondeRoad.source, label: 'NEW REQUEST' },
        { title: 'Change a booking', description: 'Email our team with your name and the details of your scheduled journey.', image: ugandaImages.entebbe.url, imageAlt: ugandaImages.entebbe.alt, imageCreditHref: ugandaImages.entebbe.source, label: 'EXISTING PLANS' },
        { title: 'Business bookings', description: 'Coordinate journeys for a team, visiting guests or a delegation.', image: ugandaImages.kampala.url, imageAlt: ugandaImages.kampala.alt, imageCreditHref: ugandaImages.kampala.source, label: 'FOR TEAMS' },
      ]}
      closingTitle="We’re happy to help with your plans."
      ctaLabel="Book a journey"
      secondaryLabel="Contact Pearl Luxe"
      secondaryHref="mailto:hello@pearlluxe.ug"
    />
  );
}
