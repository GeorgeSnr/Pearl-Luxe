'use client';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ugandaImages } from '../lib/uganda-images';

const slides = [
  { slug: 'hero-car', label: 'Kampala, in motion', fallback: ugandaImages.kampala.url, credit: 'ASally Ruth', creditUrl: ugandaImages.kampala.source, license: 'CC BY-SA 4.0' },
  { slug: 'hero-road', label: 'The Entebbe–Kampala Expressway', fallback: ugandaImages.entebbeHighway.url, credit: 'Kateregga1', creditUrl: ugandaImages.entebbeHighway.source, license: 'CC BY-SA 4.0' },
  { slug: 'lake-boat', label: 'Lake Victoria at sunset', fallback: ugandaImages.lakeVictoria.url, credit: 'Kushang Patel', creditUrl: ugandaImages.lakeVictoria.source, license: 'CC BY-SA 4.0' },
  { slug: 'lake-sunset', label: 'The River Nile at Jinja', fallback: ugandaImages.jinjaNile.url, credit: 'Owobusingye', creditUrl: ugandaImages.jinjaNile.source, license: 'CC BY 4.0' },
  { slug: 'airport-arrival', label: 'Entebbe, Uganda', fallback: ugandaImages.entebbe.url, credit: 'Kateregga1', creditUrl: ugandaImages.entebbe.source, license: 'CC BY-SA 4.0' },
  { slug: 'executive-travel', label: 'Executive travel', fallback: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2200&q=90' },
  { slug: 'city-evening', label: 'Streets of Kampala', fallback: ugandaImages.kampalaStreet.url, credit: 'ASally Ruth', creditUrl: ugandaImages.kampalaStreet.source, license: 'CC BY-SA 4.0' },
  { slug: 'premium-suv', label: 'Premium SUVs', fallback: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=2200&q=90' }
];
const INTERVAL = 6500;

type MediaRow = { slug: string; url: string };

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const next = useCallback(() => setActive((value) => (value + 1) % slides.length), []);
  const previous = useCallback(() => setActive((value) => (value - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    fetch(`/api/media?fresh=${Date.now()}`, { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : [])
      .then(setMedia)
      .catch(() => []);
  }, []);

  useEffect(() => {
    if (timer.current) clearInterval(timer.current);
    if (!paused) timer.current = setInterval(next, INTERVAL);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, next, active]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === ' ') setPaused((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, previous]);

  useEffect(() => {
    slides.forEach((slide) => {
      const item = media.find((entry) => entry.slug === slide.slug);
      const preload = new Image();
      preload.src = slide.creditUrl ? slide.fallback : item?.url || slide.fallback;
    });
  }, [media]);

  return (
    <div className="carousel-shell" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className={`hero-slides ${!loaded ? 'loading' : ''}`} aria-live="polite">
        {slides.map((slide, index) => {
          const item = media.find((entry) => entry.slug === slide.slug);
          const image = slide.creditUrl ? slide.fallback : item?.url || slide.fallback;
          return (
            <div
              key={slide.slug}
              className={`hero-slide ${index === active ? 'visible' : ''}`}
              style={{ backgroundImage: `url('${image}')` }}
              onTransitionEnd={() => index === active && setLoaded(true)}
              role="img"
              aria-label={slide.label}
            />
          );
        })}
      </div>
      <div className="carousel-tools">
        <button className="carousel-arrow" onClick={previous} aria-label="Previous image"><ChevronLeft size={18} /></button>
        <div className="carousel-caption">
          <span>{slides[active].label}</span>
          <div className="carousel-dots">
            {slides.map((slide, index) => <button aria-label={`Show ${slide.label}`} aria-current={index === active} className={index === active ? 'active' : ''} key={slide.slug} onClick={() => setActive(index)} />)}
          </div>
        </div>
        <button className="carousel-arrow" onClick={next} aria-label="Next image"><ChevronRight size={18} /></button>
        <button className="carousel-pause" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Resume carousel' : 'Pause carousel'}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>
      </div>
      {slides[active].creditUrl && (
        <a className="carousel-attribution" href={slides[active].creditUrl} target="_blank" rel="noreferrer">
          Photo: {slides[active].credit} · {slides[active].license}
        </a>
      )}
    </div>
  );
}
