import Link from 'next/link';
import { ArrowRight, Building2, Clock3, Plane, Route, ShipWheel } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import { ugandaImages } from '../lib/uganda-images';

const services = [
  { title: 'Airport transfers', description: 'A calm, punctual welcome at Entebbe International Airport, with a chauffeur ready for your arrival.', href: '/services/airport-transfers', bookingHref: '/?service=one-way#book', bookingLabel: 'Book this service', Icon: Plane, image: ugandaImages.entebbeApproach },
  { title: 'Hourly and full-day hire', description: 'Keep a dedicated chauffeur close by for meetings, appointments, shopping or a full day out.', href: '/services/hourly-hire', bookingHref: '/?service=hourly#book', bookingLabel: 'Book this service', Icon: Clock3, image: ugandaImages.kampala },
  { title: 'City-to-city', description: 'Travel comfortably between Kampala, Entebbe, Jinja and destinations across Uganda.', href: '/services/city-to-city', bookingHref: '/?service=one-way#book', bookingLabel: 'Book this service', Icon: Route, image: ugandaImages.lyantondeRoad },
  { title: 'Private boat hire', description: 'Explore Lake Victoria with a private captain and a route shaped around your plans.', href: '/services/boat-hire', bookingHref: '/?service=boat-hire#book', bookingLabel: 'Book this service', Icon: ShipWheel, image: ugandaImages.lakeVictoria },
  { title: 'Business travel', description: 'One point of contact for reliable journeys for your team, guests and delegates.', href: '/business', bookingHref: '/business#team-inquiry', bookingLabel: 'Talk to our team', Icon: Building2, image: ugandaImages.kampalaMall },
];

export default function Services() {
  return (
    <main className="marketing-page">
      <SiteHeader />
      <section className="service-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 24, 19, .84), rgba(8, 24, 19, .28)), url("${ugandaImages.lyantondeRoad.url}")` }}>
        <div>
          <p className="section-kicker">OUR SERVICES · UGANDA</p>
          <h1>Move through Uganda<br /><em>with intention.</em></h1>
          <p>Private road and water transport, thoughtfully arranged around you—from your first arrival to the last stop.</p>
          <div className="marketing-actions">
            <a className="navcta" href="/#book">Plan your journey <ArrowRight size={15} /></a>
            <Link className="marketing-secondary" href="/locations">Explore our locations</Link>
          </div>
        </div>
        <a className="service-photo-credit" href={ugandaImages.lyantondeRoad.source} target="_blank" rel="noreferrer">Photo: {ugandaImages.lyantondeRoad.credit}</a>
      </section>
      <section className="service-intro">
        <div><p className="section-kicker">TRAVEL, YOUR WAY</p><h2>One local team.<br /><em>Every kind of journey.</em></h2></div>
        <p>From a simple airport pickup to a day on the lake, tell us what matters and we’ll coordinate the details with you.</p>
      </section>
      <section className="service-directory">
        {services.map(({ title, description, href, bookingHref, bookingLabel, Icon, image }) => (
          <article className="service-directory-card" key={title}>
            <div className="service-directory-image" role="img" aria-label={image.alt} style={{ backgroundImage: `linear-gradient(180deg, transparent 42%, rgba(9, 27, 21, .56)), url("${image.url}")` }}>
              <Icon size={25} strokeWidth={1.5} />
              <a href={image.source} target="_blank" rel="noreferrer">Photo: {image.credit}</a>
            </div>
            <div className="service-directory-copy">
              <p className="section-kicker">PEARL LUXE · UGANDA</p>
              <h2>{title}</h2>
              <p>{description}</p>
              <div className="service-directory-actions">
                <Link href={href}>Explore service <ArrowRight size={15} /></Link>
                <Link href={bookingHref}>{bookingLabel} <ArrowRight size={15} /></Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <SiteFooter />
    </main>
  );
}
