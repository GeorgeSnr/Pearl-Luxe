import InfoPage from '../components/InfoPage';
import { ugandaImages } from '../lib/uganda-images';

export default function ExperiencePage() {
  return (
    <InfoPage
      kicker="THE PEARL LUXE EXPERIENCE"
      title="Step in. Breathe out."
      description="Professional local chauffeurs, comfortable vehicles and thoughtful coordination make every Pearl Luxe journey feel considered."
      heroImage={ugandaImages.entebbe.url}
      heroAlt={ugandaImages.entebbe.alt}
      heroPlace="Entebbe · Lake Victoria"
      heroCreditHref={ugandaImages.entebbe.source}
      storyKicker="THOUGHTFUL FROM THE FIRST HELLO"
      storyTitle="Travel should feel taken care of."
      storyDescription="We keep the details clear before your pickup, stay in touch around your plans and welcome the little requests that make a ride more comfortable."
      storyImage={ugandaImages.kampalaMall.url}
      storyAlt={ugandaImages.kampalaMall.alt}
      storyCreditHref={ugandaImages.kampalaMall.source}
      storyPoints={['A clear plan before pickup', 'Professional, locally experienced chauffeurs', 'Room for your timing, stops and preferences']}
      cardsTitle="Small details. A better journey."
      cardsDescription="A premium experience is more than the vehicle: it’s the welcome, the communication and the care along the way."
      cards={[
        { title: 'A warm welcome', description: 'Your pickup is coordinated in advance, with a team ready to help you get on your way.', image: ugandaImages.entebbeApproach.url, imageAlt: ugandaImages.entebbeApproach.alt, imageCreditHref: ugandaImages.entebbeApproach.source, label: 'ARRIVE WITH EASE' },
        { title: 'Your journey, your pace', description: 'Share the stops, timing and preferences that make the ride work for you.', image: ugandaImages.lyantondeRoad.url, imageAlt: ugandaImages.lyantondeRoad.alt, imageCreditHref: ugandaImages.lyantondeRoad.source, label: 'MADE PERSONAL' },
        { title: 'Travel with confidence', description: 'Dependable coordination and clear communication from our local team.', image: ugandaImages.bundibugyo.url, imageAlt: ugandaImages.bundibugyo.alt, imageCreditHref: ugandaImages.bundibugyo.source, label: 'LOCAL KNOW-HOW' },
      ]}
      closingTitle="Let us take care of the details."
      ctaLabel="Plan your journey"
    />
  );
}
