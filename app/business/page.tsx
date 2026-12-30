import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

export default function BusinessPage() {
  return (
    <InfoPage
      kicker="BUSINESS TRAVEL"
      title="One partner for every journey."
      description="Coordinate airport transfers, executive journeys and group transport for your team, visiting guests or agency clients across Uganda."
      heroImage={ugandaImages.kampala.url}
      heroAlt={ugandaImages.kampala.alt}
      heroPlace="Kampala · Uganda"
      heroCreditHref={ugandaImages.kampala.source}
      storyKicker="BUILT AROUND YOUR TEAM"
      storyTitle="Business travel, without the back-and-forth."
      storyDescription="Share your schedule and travel requirements with one local Pearl Luxe contact. We’ll help coordinate pickups, routes and group details with your team."
      storyImage={ugandaImages.entebbeHighway.url}
      storyAlt={ugandaImages.entebbeHighway.alt}
      storyCreditHref={ugandaImages.entebbeHighway.source}
      storyPoints={['Airport transfers for colleagues and guests', 'Multi-stop schedules and coordinated pickups', 'One point of contact for your requirements']}
      storySide="copy-first"
      cardsTitle="Travel plans that keep work moving."
      cardsDescription="From one executive arrival to a full visiting delegation, tell us what you need and we’ll discuss the best arrangement."
      cards={[
        { title: 'Visiting guests', description: 'Give colleagues, clients and partners a clear, considered welcome in Uganda.', image: ugandaImages.entebbeApproach.url, imageAlt: ugandaImages.entebbeApproach.alt, imageCreditHref: ugandaImages.entebbeApproach.source, label: 'GUEST ARRIVALS' },
        { title: 'A day across Kampala', description: 'Coordinate multiple meetings and stops around your team’s schedule.', image: ugandaImages.kampalaMall.url, imageAlt: ugandaImages.kampalaMall.alt, imageCreditHref: ugandaImages.kampalaMall.source, label: 'CITY MEETINGS' },
        { title: 'Teams on the move', description: 'Discuss the right vehicle class and pickup plan for groups and delegations.', image: ugandaImages.lyantondeRoad.url, imageAlt: ugandaImages.lyantondeRoad.alt, imageCreditHref: ugandaImages.lyantondeRoad.source, label: 'GROUP JOURNEYS' },
      ]}
      closingTitle="Let’s make your travel easier to manage."
      ctaLabel="Discuss business travel"
      ctaHref="#team-inquiry"
      secondaryLabel="Explore our services"
      showTeamForm
    />
  );
}
