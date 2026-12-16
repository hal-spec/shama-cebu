// About page: the homepage "About us" text, with links to the services, FAQ and policies. No new claims.
import { DocBody, SubHero } from '../../components/SubPage';
import { MESSENGER, QUOTE_PHONE } from '../../data/contact';

export default function AboutShama() {
  return (
    <>
      <SubHero
        crumb="About"
        title={<>About SHAMA <span className="hollow">Travel and Tours</span></>}
        lede={<>
          Established in 2023, SHAMA Travel and Tours is a Cebu-based car and van rental business providing reliable and flexible
          transportation services for locals, tourists, families, and corporate clients.
        </>}
      />
      <DocBody>

        <section>
          <h2>What we do</h2>
          <p>
            We offer self-drive car rentals and private transportation with experienced drivers. From airport transfers and city tours to
            provincial trips, business travel, weddings, and special events, we help customers find the right vehicle for their journey.
          </p>
          <ul>
            <li><a href="/airport-pier-transfers/">Airport & pier transfers</a></li>
            <li><a href="/van-rental-with-driver/">Van rental with driver</a></li>
            <li><a href="/self-drive-car-rental/">Self-drive car rental</a></li>
            <li><a href="/cebu-tour-transport/">Cebu tours & day trips</a></li>
          </ul>
        </section>
        <section>
          <h2>Languages</h2>
          <p>Our team communicates in English, Filipino, and Cebuano, making travel coordination easier for both local and international customers.</p>
        </section>
        <section>
          <h2>Booking and policies</h2>
          <p>
            A 20% reservation fee confirms your booking. See our <a href="/booking-terms/">Booking Terms & Conditions</a>,
            including <a href="/booking-terms/#cancellation">cancellations and refunds</a>, our <a href="/privacy-policy/">Privacy Policy</a>,
            and the <a href="/#faq">frequently asked questions</a>.
          </p>
        </section>
        <section>
          <h2>Get in touch</h2>
          <p>Visit our <a href="/contact/">contact page</a> for our phone numbers, office address and hours.</p>
          <div className="service-cta">
            <a className="service-book" href="/#book">Request a quote</a>
            <a className="service-call" href={`tel:${QUOTE_PHONE}`}>Call 0995-762-9196</a>
            <a className="service-call" href={MESSENGER}>Message us on Messenger</a>
          </div>
        </section>
      </DocBody>
    </>
  );
}
