import { ArrowRight, BadgeCheck, Building2, CarFront, Clock3, Plane, Route, ShieldCheck, ShipWheel, Star } from 'lucide-react';
import BookingForm from './components/BookingForm';
import HeroCarousel from './components/HeroCarousel';
import { SiteFooter, SiteHeader } from './components/SiteChrome';
import { ugandaImages } from './lib/uganda-images';

export default function Home() {
  const journeys = [
    { Icon: Plane, kicker: 'AIRPORT TRANSFERS', title: 'Smooth landings, every time.', text: 'Clear pickup coordination helps make your arrival feel effortless.', href: '/services/airport-transfers', bookingHref: '/?service=one-way#book', bookingLabel: 'Book this service', image: ugandaImages.entebbeHighway.url },
    { Icon: Clock3, kicker: 'HOURLY & FULL-DAY HIRE', title: 'Make the day entirely yours.', text: 'A professional chauffeur remains close, ready for every meeting or stop.', href: '/services/hourly-hire', bookingHref: '/?service=hourly#book', bookingLabel: 'Book this service', image: ugandaImages.kampala.url },
    { Icon: Route, kicker: 'CITY-TO-CITY', title: 'Between cities, beautifully.', text: 'Comfortable intercity travel across Kampala, Entebbe, Jinja and beyond.', href: '/services/city-to-city', bookingHref: '/?service=one-way#book', bookingLabel: 'Book this service', image: ugandaImages.jinjaNile.url },
    { Icon: ShipWheel, kicker: 'PRIVATE BOAT HIRE', title: 'Make the lake your own.', text: 'Explore Lake Victoria with a private captain and a day planned around you.', href: '/services/boat-hire', bookingHref: '/?service=boat-hire#book', bookingLabel: 'Book this service', image: ugandaImages.lakeVictoria.url },
    { Icon: Building2, kicker: 'BUSINESS TRAVEL', title: 'Every journey, one partner.', text: 'Reliable transport planning for teams, agencies and visiting delegates.', href: '/business', bookingHref: '/business#team-inquiry', bookingLabel: 'Talk to our team', image: ugandaImages.kampalaMall.url },
  ];

  return (
    <main>
      <SiteHeader />

      <section className="hero hero-premium">
        <HeroCarousel />
        <div className="herooverlay" />
        <div className="herocopy">
          <p className="eyebrow">CHAUFFEUR SERVICE · UGANDA</p>
          <h1>Your journey.<br /><em>Our standard.</em></h1>
          <p className="lede">Thoughtful chauffeur service for airport arrivals, city travel and journeys across Uganda.</p>
        </div>
        <div className="bookcard" id="book"><BookingForm /></div>
        <nav className="hero-quick" aria-label="Explore our services">
          <a href="/services/airport-transfers"><Plane size={16} /> Airport transfers</a>
          <a href="/services/hourly-hire"><Clock3 size={16} /> Hourly chauffeur</a>
          <a href="/services/city-to-city"><Route size={16} /> City-to-city</a>
        </nav>
      </section>

      <section className="service-section" id="services">
        <div className="firefly-layer" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="section-heading">
          <p className="section-kicker">ARRIVE AT YOUR BEST</p>
          <h2>Effortless journeys,<br /><em>tailored to you.</em></h2>
        </div>
        <div className="journey-grid">
          {journeys.map(({ Icon, kicker, title, text, href, bookingHref, bookingLabel, image }) => (
            <article className="journey-card" key={title}>
              <div className="journey-art" style={{ backgroundImage: `linear-gradient(180deg, rgba(13,23,20,.04), rgba(13,23,20,.24)), url('${image}')` }}>
                <span><Icon strokeWidth={1.4} /></span>
              </div>
              <div className="journey-copy">
                <p>{kicker}</p>
                <h3>{title}</h3>
                <span>{text}</span>
                <div className="journey-actions">
                  <a href={href}>Learn more <ArrowRight size={15} /></a>
                  <a className="journey-book-link" href={bookingHref}>{bookingLabel} <ArrowRight size={15} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="fleet-section" id="fleet">
        <div className="firefly-layer" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="fleet-heading">
          <div>
            <p className="section-kicker">THE PEARL LUXE FLEET</p>
            <h2>Premium travel.<br /><em>Made personal.</em></h2>
          </div>
          <p>Choose a vehicle to match the journey, from quiet airport transfers to spacious group travel.</p>
        </div>
        <div className="fleet-grid">
          <article>
            <div className="fleet-icon fleet-business"><span>Business Class</span></div>
            <p>EXECUTIVE</p>
            <h3>Business Class</h3>
            <span>Refined comfort for meetings, airport arrivals and everyday city travel.</span>
            <a href="/fleet">Choose vehicle <ArrowRight size={15} /></a>
          </article>
          <article>
            <div className="fleet-icon fleet-suv"><span>Luxury SUV</span></div>
            <p>PREMIUM</p>
            <h3>Luxury SUV</h3>
            <span>Generous space and confident travel for families, luggage and longer routes.</span>
            <a href="/fleet">Choose vehicle <ArrowRight size={15} /></a>
          </article>
          <article>
            <div className="fleet-icon fleet-van"><span>Luxury Van</span></div>
            <p>GROUP</p>
            <h3>Luxury Van</h3>
            <span>Coordinated transport for guests, delegations and airport groups.</span>
            <a href="/fleet">Choose vehicle <ArrowRight size={15} /></a>
          </article>
        </div>
      </section>

      <section className="rewards-section">
        <div className="rewards-content">
          <p className="section-kicker">PEARL LUXE CIRCLE</p>
          <h2>Member-only<br /><em>journey rewards.</em></h2>
          <p>Join for free and enjoy preferred rates, priority vehicles and thoughtful extras on every journey.</p>
          <a href="/rewards" className="rewards-link">Join Pearl Luxe Circle <ArrowRight size={16} /></a>
        </div>
        <div className="rewards-offer">
          <strong>UP TO</strong>
          <span>20%<small>off</small></span>
        </div>
      </section>

      <section className="offers-section">
        <div className="firefly-layer" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="offers-heading">
          <div>
            <p className="section-kicker">SPECIAL OFFERS</p>
            <h2>More reasons to<br /><em>travel beautifully.</em></h2>
          </div>
          <a href="/offers">View all offers <ArrowRight size={15} /></a>
        </div>
        <div className="offer-grid">
          <article>
            <div className="offer-image offer-week"><span>UP TO 15% OFF</span></div>
            <div className="offer-copy">
              <h3>Start the week in style</h3>
              <p>Save on airport pickups and city journeys from Sunday through Wednesday.</p>
              <a href="/#book">Book now <ArrowRight size={15} /></a>
            </div>
          </article>
          <article>
            <div className="offer-image offer-premium"><span>UP TO 15% OFF</span></div>
            <div className="offer-copy">
              <h3>Elevate your drive</h3>
              <p>Enjoy preferred pricing on premium SUVs and executive vehicles.</p>
              <a href="/#book">Book now <ArrowRight size={15} /></a>
            </div>
          </article>
          <article>
            <div className="offer-image offer-business"><span>CORPORATE</span></div>
            <div className="offer-copy">
              <h3>Business travel, considered</h3>
              <p>Centralised bookings and exclusive benefits for companies and agencies.</p>
              <a href="/business">Register now <ArrowRight size={15} /></a>
            </div>
          </article>
        </div>
      </section>

      <section className="value-strip">
        <article>
          <BadgeCheck strokeWidth={1.5} />
          <div><strong>Clear booking</strong><p>Transparent details with no unwelcome surprises.</p></div>
        </article>
        <article>
          <ShieldCheck strokeWidth={1.5} />
          <div><strong>Vetted chauffeurs</strong><p>Professional, discreet and locally experienced.</p></div>
        </article>
        <article>
          <Star strokeWidth={1.5} />
          <div><strong>Premium service</strong><p>Every journey shaped around your schedule.</p></div>
        </article>
      </section>

      <section className="experience" id="experience">
        <div className="firefly-layer" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="experience-copy">
          <p className="section-kicker">THE PEARL LUXE EXPERIENCE</p>
          <h2>Step in.<br /><em>Breathe out.</em></h2>
          <p>Every detail is considered, from the welcome at arrivals to the last stop on your itinerary.</p>
          <div className="experience-list">
            <div><strong>01</strong><p><b>A welcome like no other</b> Your chauffeur is punctual, discreet and ready to help.</p></div>
            <div><strong>02</strong><p><b>You set the tone</b> Choose the pace, temperature and stops that suit you.</p></div>
            <div><strong>03</strong><p><b>Travel with confidence</b> Vetted professionals and carefully maintained vehicles.</p></div>
          </div>
        </div>
        <div className="experience-image" />
      </section>

      <section className="promise-section" id="business">
        <p className="section-kicker">EXPECT EXCELLENCE</p>
        <h2>Ready for what comes next.</h2>
        <div className="promise-grid">
          <div><strong>Local expertise</strong><p>Professional chauffeurs who know Uganda&apos;s roads.</p></div>
          <div><strong>Premium fleet</strong><p>Comfortable vehicles selected for every journey.</p></div>
          <div><strong>Reliable service</strong><p>Clear communication and dependable pickups.</p></div>
          <div><strong>Business ready</strong><p>Simple coordination for teams and organisations.</p></div>
        </div>
        <a className="white-link" href="/business">Talk to our team <ArrowRight size={16} /></a>
      </section>

      <section className="testimonials">
        <div className="firefly-layer" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="testimonial-heading">
          <p className="section-kicker">GUEST STORIES</p>
          <h2>Trusted for the moments<br /><em>that matter.</em></h2>
        </div>
        <div className="testimonial-grid">
          <blockquote>
            <div className="stars">★★★★★</div>
            <p>“The pickup was seamless. My chauffeur was waiting, communicated clearly and made the journey into Kampala effortless.”</p>
            <cite>Guest · Entebbe Airport</cite>
          </blockquote>
          <blockquote>
            <div className="stars">★★★★★</div>
            <p>“Pearl Luxe coordinated every stop for our team. Professional service, a comfortable vehicle and no logistical stress.”</p>
            <cite>Travel manager · Kampala</cite>
          </blockquote>
          <blockquote>
            <div className="stars">★★★★★</div>
            <p>“A calm, beautifully organised transfer after a long flight. This is exactly how premium travel should feel.”</p>
            <cite>Corporate guest · Jinja</cite>
          </blockquote>
        </div>
      </section>

      <section className="finalcta">
        <p className="section-kicker">READY WHEN YOU ARE</p>
        <h2>Your chauffeur awaits.</h2>
        <a className="navcta" href="#book">Plan your journey <ArrowRight size={16} /></a>
      </section>
      <SiteFooter />
    </main>
  );
}
