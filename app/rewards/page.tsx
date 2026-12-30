import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

export default function RewardsPage() {
  return (
    <InfoPage
      kicker="PEARL LUXE CIRCLE"
      title="A little more for every return journey."
      description="Join our guest list for preferred rates, priority support and thoughtful extras. Contact our team to ask about membership and current benefits."
      heroImage={ugandaImages.lakeVictoria.url}
      heroAlt={ugandaImages.lakeVictoria.alt}
      heroPlace="Lake Victoria · Uganda"
      heroCreditHref={ugandaImages.lakeVictoria.source}
      storyKicker="A WARMER WELCOME BACK"
      storyTitle="Travel with a few more thoughtful touches."
      storyDescription="Pearl Luxe Circle is our way of recognising returning guests. Reach out to learn about membership and which benefits are available for your plans."
      storyImage={ugandaImages.kampala.url}
      storyAlt={ugandaImages.kampala.alt}
      storyCreditHref={ugandaImages.kampala.source}
      storyPoints={['Ask about member rates on eligible journeys', 'Get help coordinating upcoming plans', 'Share the small details that make you comfortable']}
      cardsTitle="More care around every trip."
      cardsDescription="Membership benefits depend on your journey and current availability. Our team can walk you through the details."
      cards={[
        { title: 'Preferred rates', description: 'Ask our team about member pricing on eligible journeys.', image: ugandaImages.lyantondeRoad.url, imageAlt: ugandaImages.lyantondeRoad.alt, imageCreditHref: ugandaImages.lyantondeRoad.source, label: 'MEMBER BENEFIT' },
        { title: 'Priority support', description: 'Get a helpful point of contact as you coordinate your upcoming travel.', image: ugandaImages.kampalaMall.url, imageAlt: ugandaImages.kampalaMall.alt, imageCreditHref: ugandaImages.kampalaMall.source, label: 'HERE TO HELP' },
        { title: 'Thoughtful extras', description: 'Let us know what makes your journey more comfortable, from pickup notes to preferences.', image: ugandaImages.entebbeApproach.url, imageAlt: ugandaImages.entebbeApproach.alt, imageCreditHref: ugandaImages.entebbeApproach.source, label: 'MADE PERSONAL' },
      ]}
      closingTitle="Make your next journey feel familiar."
      ctaLabel="Ask about membership"
      ctaHref="mailto:hello@pearlluxe.ug?subject=Pearl%20Luxe%20Circle"
      secondaryLabel="View current offers"
      secondaryHref="/offers"
    />
  );
}
