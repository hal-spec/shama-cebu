import { useEffect } from 'react';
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
import ServiceOptions from '../components/ServiceOptions';
import ServiceStrip from '../components/ServiceStrip';
import { useBooking } from '../lib/booking';

export default function Home() {
  const { openBooking } = useBooking();

  // Service pages link to /#book: open the booking panel straight away.
  useEffect(() => {
    if (location.hash === '#book') openBooking(document.getElementById('open-booking'));
  }, [openBooking]);

  return (
    <>
      <a className="absolute -top-16 left-3 z-30 rounded-lg bg-white px-3.5 py-2.5 font-semibold text-[#111] no-underline focus:top-3" href="#home">
        Skip to content
      </a>
      <Header />
      <Journey />
      <main id="home">
        <Hero />
        <ServiceStrip />
        <Destinations />
        <Fleet />
        <ServiceOptions />
        <Experience />
        <About />
        <Reviews />
      </main>
      <Footer />
      <BookingDialog />
    </>
  );
}
