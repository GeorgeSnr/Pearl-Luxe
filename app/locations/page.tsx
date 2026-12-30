import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import { ugandaImages } from '../lib/uganda-images';

const locations = [
  { title: 'Kampala', region: 'THE CAPITAL', description: 'City transfers, business travel, events and regional departures, coordinated around your day.', href: '/services/hourly-hire', image: ugandaImages.kampala },
  { title: 'Entebbe', region: 'AIRPORT & LAKESHORE', description: 'Airport arrivals, departures and private transfers along the Lake Victoria shoreline.', href: '/services/airport-transfers', image: ugandaImages.entebbe },
  { title: 'Jinja', region: 'EASTERN UGANDA', description: 'Comfortable journeys to the riverside city and the source of the Nile.', href: '/services/city-to-city', image: ugandaImages.jinjaNile },
  { title: 'Source of the Nile', region: 'JINJA · EASTERN UGANDA', description: 'Visit the historic Nile source and explore Jinja’s riverfront at your own pace.', href: '/services/city-to-city', image: ugandaImages.jinjaNile },
  { title: 'Lake Victoria', region: 'A JOURNEY BY WATER', description: 'Private boat hire from key landing points, arranged around the kind of day you have in mind.', href: '/services/boat-hire', image: ugandaImages.lakeVictoria },
  { title: 'Ssese Islands', region: 'LAKE VICTORIA', description: 'Plan a lakeside escape to the archipelago and discuss boat connections with our team.', href: '/services/boat-hire', image: ugandaImages.lakeVictoria },
  { title: 'Murchison Falls', region: 'NORTHWESTERN UGANDA', description: 'Plan a private road journey to the falls, wildlife and open savannah of Uganda’s largest national park.', href: '/services/city-to-city', image: ugandaImages.murchisonFalls },
  { title: 'Queen Elizabeth National Park', region: 'WESTERN UGANDA', description: 'Explore crater lakes, savannah landscapes and the Kazinga Channel region.', href: '/services/city-to-city', image: ugandaImages.queenElizabeth },
  { title: 'Bwindi Impenetrable Forest', region: 'SOUTHWESTERN UGANDA', description: 'Arrange the scenic drive to the forested highlands and mountain gorilla trekking region.', href: '/services/city-to-city', image: ugandaImages.bwindi },
  { title: 'Kibale Forest', region: 'FORT PORTAL · WESTERN UGANDA', description: 'Travel to the forest and crater-lake region known for chimpanzee tracking.', href: '/services/city-to-city', image: ugandaImages.kibale },
  { title: 'Lake Bunyonyi', region: 'KABALE · SOUTHWESTERN UGANDA', description: 'Discover the quiet lake, terraced hillsides and island-dotted scenery near Kabale.', href: '/services/city-to-city', image: ugandaImages.lakeBunyonyi },
  { title: 'Sipi Falls', region: 'MOUNT ELGON · EASTERN UGANDA', description: 'Head into the foothills of Mount Elgon to see the Sipi waterfalls and surrounding trails.', href: '/services/city-to-city', image: ugandaImages.sipiFalls },
  { title: 'Kidepo Valley National Park', region: 'NORTHEASTERN UGANDA', description: 'Plan ahead for the remote savannah, mountain views and wildlife of the far northeast.', href: '/services/city-to-city', image: ugandaImages.kidepo },
  { title: 'Rwenzori Mountains', region: 'KASESE · WESTERN UGANDA', description: 'Travel to the foothills of the Mountains of the Moon and the surrounding highlands.', href: '/services/city-to-city', image: ugandaImages.rwenzori },
  { title: 'Lake Mburo National Park', region: 'ANKOLE · WESTERN UGANDA', description: 'Make a stop among rolling grasslands, acacia woodland and lakeside wildlife.', href: '/services/city-to-city', image: ugandaImages.lakeMburo },
  { title: 'Mgahinga Gorilla National Park', region: 'SOUTHWESTERN UGANDA', description: 'Reach the Virunga volcanoes and forested trails in Uganda’s smallest national park.', href: '/services/city-to-city', image: ugandaImages.mgahinga },
  { title: 'Mount Elgon', region: 'EASTERN UGANDA', description: 'Explore the mountain’s forested slopes, caves and highland viewpoints.', href: '/services/city-to-city', image: ugandaImages.mountElgon },
  { title: 'Fort Portal', region: 'TOORO · WESTERN UGANDA', description: 'Use this highland city as a base for nearby crater lakes, Kibale Forest and the Rwenzori foothills.', href: '/services/city-to-city', image: ugandaImages.fortPortal },
];

export default function Locations() {
  return (
    <main className="marketing-page locations-page">
      <SiteHeader />
      <section className="locations-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 24, 19, .82), rgba(8, 24, 19, .22)), url("${ugandaImages.entebbeHighway.url}")` }}>
        <div>
          <p className="section-kicker">WHERE WE GO · UGANDA</p>
          <h1>From the city<br />to the wild.</h1>
          <p>Thoughtful road and water journeys, shaped around the places you want to be.</p>
          <div className="marketing-actions">
            <a className="navcta" href="/#book">Book a transfer <ArrowRight size={15} /></a>
            <Link className="marketing-secondary" href="/services">View services</Link>
          </div>
        </div>
        <a className="service-photo-credit" href={ugandaImages.entebbeHighway.source} target="_blank" rel="noreferrer">Photo: {ugandaImages.entebbeHighway.credit}</a>
      </section>
      <section className="locations-intro">
        <p className="section-kicker">LOCAL KNOW-HOW, PERSONAL SERVICE</p>
        <h2>Wherever Uganda takes you.</h2>
        <p>Start with a pickup point and destination. Our team can help coordinate the route, timing and the details that make the journey yours.</p>
      </section>
      <section className="location-directory">
        {locations.map((location, index) => (
          <article className="location-card" key={location.title}>
            <div className="location-card-image">
              <Image
                className="location-card-photo"
                src={location.image.url}
                alt={location.image.alt}
                fill
                sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 48px), 42vw"
                loading="lazy"
                unoptimized
              />
              <div className="location-card-shade" aria-hidden="true" />
              <span>{String(index + 1).padStart(2, '0')}</span>
              <a href={location.image.source} target="_blank" rel="noreferrer">Photo: {location.image.credit}</a>
            </div>
            <div className="location-card-copy">
              <p className="section-kicker">{location.region}</p>
              <h2>{location.title}</h2>
              <p>{location.description}</p>
              <Link href={location.href}>Plan this journey <ArrowRight size={15} /></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="locations-note">
        <div>
          <p className="section-kicker">YOUR ROUTE, YOUR WAY</p>
          <h2>Going somewhere else?</h2>
          <p>Share your pickup and destination in the booking form. We’ll let you know how we can help with your route.</p>
        </div>
        <a className="navcta" href="/#book">Plan a journey <ArrowRight size={15} /></a>
      </section>
      <SiteFooter />
    </main>
  );
}
