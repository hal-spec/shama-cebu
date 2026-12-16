import { useEffect, useRef, type ReactNode } from 'react';
import About from '../components/About';
import BookingDialog from '../components/BookingDialog';
import Destinations from '../components/Destinations';
import Experience from '../components/Experience';
import Fleet from '../components/Fleet';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Journey from '../components/journey/Journey';
import Reviews from '../components/Reviews';
import RoadBackground, { useRoadPanel } from '../components/RoadBackground';
import { ROAD } from '../data/road';
import ServiceOptions from '../components/ServiceOptions';
import ServiceStrip from '../components/ServiceStrip';
import { useBooking } from '../lib/booking';

/** A light section with the Reviews highway faintly behind it, the lines fading in and out at the edges.
    .fade-to-light: white into the fleet's pale grey ("Book it your way"); .road-light: pale grey throughout;
    .road-flip mirrors the road (styles: effects.css). */
function RoadBand({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const band = useRef<HTMLDivElement>(null);
  useRoadPanel(band);
  return (
    <div ref={band} className={`road-panel ${className}`}>
      <RoadBackground id={id} {...ROAD} glowX="78%" />
      {children}
    </div>
  );
}

export default function Home() {
  const { openBooking } = useBooking();

  // Service pages link to /#book: open the booking panel straight away.
  useEffect(() => {
    if (location.hash === '#book') openBooking(document.getElementById('open-booking'));
  }, [openBooking]);

  return (
    <>
      <a className="absolute -top-16 left-3 z-30 rounded-lg bg-white px-3.5 py-2.5 font-semibold text-ink no-underline focus:top-3" href="#home">
        Skip to content
      </a>
      <Header />
      <Journey />
      <main id="home">
        <Hero />
        <div className="fade-strip" aria-hidden="true" /> {/* the hero's near-black fading to white for the destination photos */}
        <Destinations />
        <ServiceStrip />
        <RoadBand id="sv-m0" className="fade-to-light"><ServiceOptions /></RoadBand>
        {/* the same faint highway carries on behind the light sections, mirrored on alternate ones */}
        <RoadBand id="fl-m0" className="road-light road-flip"><Fleet /></RoadBand>
        <RoadBand id="ex-m0" className="road-light"><Experience /></RoadBand>
        <RoadBand id="ab-m0" className="road-light road-flip"><About /></RoadBand>
        <Reviews />
      </main>
      <Footer />
      <BookingDialog />
    </>
  );
}
