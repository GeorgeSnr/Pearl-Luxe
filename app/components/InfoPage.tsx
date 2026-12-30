import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SiteFooter, SiteHeader } from './SiteChrome';
import { ugandaImages } from '../lib/uganda-images';
import TeamInquiryForm from './TeamInquiryForm';

type InfoCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCreditHref?: string;
  label: string;
};

type InfoPageProps = {
  kicker: string;
  title: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  heroPlace: string;
  heroCreditHref?: string;
  storyKicker: string;
  storyTitle: string;
  storyDescription: string;
  storyImage: string;
  storyAlt: string;
  storyCreditHref?: string;
  storyPoints: string[];
  storySide?: 'image-first' | 'copy-first';
  cardsTitle: string;
  cardsDescription: string;
  cards: InfoCard[];
  closingTitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showTeamForm?: boolean;
};

function photoCredit(imageUrl: string) {
  return Object.values(ugandaImages).find((image) => image.url === imageUrl)?.credit ?? 'Photo source';
}

export default function InfoPage({
  kicker,
  title,
  description,
  heroImage,
  heroAlt,
  heroPlace,
  heroCreditHref,
  storyKicker,
  storyTitle,
  storyDescription,
  storyImage,
  storyAlt,
  storyCreditHref,
  storyPoints,
  storySide = 'image-first',
  cardsTitle,
  cardsDescription,
  cards,
  closingTitle,
  ctaLabel = 'Plan your journey',
  ctaHref = '/#book',
  secondaryLabel = 'Explore services',
  secondaryHref = '/services',
  showTeamForm = false,
}: InfoPageProps) {
  return (
    <main className="marketing-page info-page">
      <SiteHeader />
      <section
        className="info-hero"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 24, 19, .84), rgba(8, 24, 19, .35) 62%, rgba(8, 24, 19, .12)), url("${heroImage}")` }}
      >
        <div className="info-hero-copy">
          <p className="section-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="marketing-actions">
            <Link className="navcta" href={ctaHref}>{ctaLabel} <ArrowRight size={15} /></Link>
            <Link className="marketing-secondary" href={secondaryHref}>{secondaryLabel}</Link>
          </div>
        </div>
        <div className="info-hero-caption">
          <span>{heroPlace}</span>
          {heroCreditHref && <a href={heroCreditHref} target="_blank" rel="noreferrer">Photo: {photoCredit(heroImage)}</a>}
          <span className="sr-only">Photograph: {heroAlt}</span>
        </div>
      </section>

      <section className={`info-story ${storySide === 'copy-first' ? 'copy-first' : ''}`}>
        <div
          className="info-story-image"
          role="img"
          aria-label={storyAlt}
          style={{ backgroundImage: `url("${storyImage}")` }}
        >
          {storyCreditHref && <a href={storyCreditHref} target="_blank" rel="noreferrer">Photo: {photoCredit(storyImage)}</a>}
        </div>
        <div className="info-story-copy">
          <p className="section-kicker">{storyKicker}</p>
          <h2>{storyTitle}</h2>
          <p>{storyDescription}</p>
          <ul>
            {storyPoints.map((point) => <li key={point}><Check size={16} />{point}</li>)}
          </ul>
        </div>
      </section>

      <section className="info-offerings">
        <div className="info-section-heading">
          <div>
            <p className="section-kicker">THE PEARL LUXE DIFFERENCE</p>
            <h2>{cardsTitle}</h2>
          </div>
          <p>{cardsDescription}</p>
        </div>
        <div className="info-card-grid">
          {cards.map((card, index) => (
            <article className="info-card" key={card.title}>
              <div
                className="info-card-image"
                role="img"
                aria-label={card.imageAlt}
                style={{ backgroundImage: `linear-gradient(180deg, transparent 44%, rgba(9, 27, 21, .55)), url("${card.image}")` }}
              >
                <span>{card.label}</span>
                {card.imageCreditHref && <a href={card.imageCreditHref} target="_blank" rel="noreferrer" aria-label={`Photo: ${photoCredit(card.image)}`}>Photo: {photoCredit(card.image)}</a>}
              </div>
              <div className="info-card-copy">
                <span className="info-card-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="info-closing">
        <div>
          <p className="section-kicker">PEARL LUXE · UGANDA</p>
          <h2>{closingTitle}</h2>
        </div>
        <div className="info-closing-actions">
          <Link className="navcta" href={ctaHref}>{ctaLabel} <ArrowRight size={15} /></Link>
          <Link href="/locations">Discover Uganda <ArrowRight size={15} /></Link>
        </div>
      </section>
      {showTeamForm && <TeamInquiryForm />}
      <SiteFooter />
    </main>
  );
}
