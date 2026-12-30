import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import { ugandaImages } from '../lib/uganda-images';

const locations = [
  { title: 'Kampala', region: 'THE CAPITAL', description: 'City transfers, business travel, events and regional departures, coordinated around your day.', href: '/services/hourly-hire', image: ugandaImages.kampala, number: '01' },
  { title: 'Entebbe', region: 'AIRPORT & LAKESHORE', description: 'Airport arrivals, departures and private transfers along the Lake Victoria shoreline.', href: '/services/airport-transfers', image: ugandaImages.entebbe, number: '02' },
  { title: 'Jinja', region: 'EASTERN UGANDA', description: 'Comfortable city-to-city journeys to Jinja for a visit, stay or riverside occasion.', href: '/services/city-to-city', image: ugandaImages.jinjaNile, number: '03' },
  { title: 'Lake Victoria', region: 'A JOURNEY BY WATER', description: 'Private boat hire from key landing points, arranged around the kind of day you have in mind.', href: '/services/boat-hire', image: ugandaImages.lakeVictoria, number: '04' },
];

export default function Locations() {
  return (
    <main className="marketing-page locations-page">
      <SiteHeader />
      <section className="locations-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 24, 19, .82), rgba(8, 24, 19, .22)), url("${ugandaImages.entebbeHighway.url}")` }}>
        <div>
          <p className="section-kicker">WHERE WE GO · UGANDA</p>
          <h1>From the city<br />to the lake.</h1>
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
        {locations.map((location) => (
          <article className="location-card" key={location.title}>
            <div className="location-card-image" role="img" aria-label={location.image.alt} style={{ backgroundImage: `linear-gradient(180deg, transparent 44%, rgba(9, 27, 21, .56)), url("${location.image.url}")` }}>
              <span>{location.number}</span>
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
