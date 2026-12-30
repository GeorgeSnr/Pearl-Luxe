import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

export default function OffersPage() {
  return (
    <InfoPage
      kicker="PEARL LUXE OFFERS"
      title="More reasons to travel beautifully."
      description="Ask our team about current weekday, premium vehicle and business travel offers when you plan your next journey."
      heroImage={ugandaImages.lyantondeRoad.url}
      heroAlt={ugandaImages.lyantondeRoad.alt}
      heroPlace="Lyantonde District · Uganda"
      heroCreditHref={ugandaImages.lyantondeRoad.source}
      storyKicker="GOOD TO KNOW BEFORE YOU GO"
      storyTitle="The right offer starts with your plans."
      storyDescription="Offers and availability can change. Tell us when and where you’re travelling, and our team will share the current options for your journey."
      storyImage={ugandaImages.lakeVictoria.url}
      storyAlt={ugandaImages.lakeVictoria.alt}
      storyCreditHref={ugandaImages.lakeVictoria.source}
      storyPoints={['Ask about eligible weekday journeys', 'Request current rates for premium vehicle classes', 'Discuss coordinated bookings for your organisation']}
      cardsTitle="What are you planning?"
      cardsDescription="These are some of the ways guests ask us to help them travel. Contact our team for current rates and eligibility."
      cards={[
        { title: 'Weekday journeys', description: 'Ask about current offers for eligible Sunday through Wednesday pickups.', image: ugandaImages.kampala.url, imageAlt: ugandaImages.kampala.alt, imageCreditHref: ugandaImages.kampala.source, label: 'SELECT WEEKDAYS' },
        { title: 'Premium vehicles', description: 'Request current rates for executive cars and premium SUVs.', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=88', imageAlt: 'Premium SUV ready for a road journey', label: 'PREMIUM FLEET' },
        { title: 'Business travel', description: 'Talk with us about coordinated bookings for companies and agencies.', image: ugandaImages.kampalaMall.url, imageAlt: ugandaImages.kampalaMall.alt, imageCreditHref: ugandaImages.kampalaMall.source, label: 'BUSINESS' },
      ]}
      closingTitle="Let’s find the right journey for you."
      ctaLabel="Ask about an offer"
      ctaHref="mailto:hello@pearlluxe.ug?subject=Pearl%20Luxe%20offers"
      secondaryLabel="Book a journey"
      secondaryHref="/#book"
    />
  );
}
