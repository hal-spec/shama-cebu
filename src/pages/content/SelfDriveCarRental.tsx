// Converted from the original self-drive-car-rental/index.html. Content is unchanged; the title and introduction are in SubHero.
import { DocBody, SubHero } from '../../components/SubPage';

export default function SelfDriveCarRental() {
  return (
    <>
      <SubHero
        crumb="Self-drive car rental"
        title={<>Self-drive car rental <span className="hollow">in Cebu</span></>}
        lede={<>Drive yourself around Cebu in a Toyota hybrid sedan or a GL Grandia van. Rates are per day of 24 hours; a 12-hour rental is available on request.</>}
      >
        <div className="service-cta"><a className="service-book" href="/#book">Request a quote</a><a className="service-call" href="tel:+639957629196">Call 0995-762-9196</a><a className="service-call" href="https://m.me/shamatravelandtoursofficial">Message us on Messenger</a></div>
      </SubHero>
      <DocBody>
<section><h2>Daily rates</h2><div className="table-wrap"><table><thead><tr><th scope="col">Vehicle</th><th scope="col">Passengers</th><th scope="col">Per day (24 hours)</th></tr></thead><tbody><tr><td>Vios ATIV Hybrid</td><td>Up to 4</td><td>₱2,000</td></tr><tr><td>Corolla Altis Hybrid</td><td>Up to 4</td><td>₱3,500</td></tr><tr><td>GL Grandia</td><td>Up to 11</td><td>₱5,000</td></tr></tbody></table></div></section><section><h2>Requirements</h2><ul><li>The driver must be at least 23 years old and have held a physical driver’s license for at least 2 years.</li><li>A valid government-issued ID, kept by SHAMA during the rental and returned when it ends.</li><li>Foreign license holders can drive for up to 90 days after arriving in the Philippines. A license not in English needs an International Driving Permit.</li><li>A refundable security deposit equal to one day’s rate, returned within 7–15 business days.</li></ul></section><section><h2>Good to know</h2><ul><li>Drive within the Province of Cebu. Taking the vehicle outside Cebu, including by ferry, needs SHAMA’s written approval first.</li><li>Return the vehicle with the same fuel level. A fuel shortfall is charged, plus a ₱500 service fee.</li><li>Late returns are charged at 10% of the daily rate per hour (30 minutes counts as one hour). More than 4 hours late counts as an extra day.</li><li>Delivery to you or pick-up from you: ₱1,000 each way. Car wash: ₱500.</li><li>All vehicles have GPS tracking. See our <a href="/privacy-policy/#gps">Privacy Policy</a>.</li></ul><p>The full rules are in our <a href="/booking-terms/#self-drive">Booking Terms</a>.</p></section><section><h2>Ready to book?</h2><p>Send your travel date, pickup point, destination and the number of passengers and bags. Our team replies with availability and a quote. A 20% reservation fee confirms your booking; see our <a href="/booking-terms/">Booking Terms</a> for payment, cancellation and rescheduling.</p><div className="service-cta"><a className="service-book" href="/#book">Request a quote</a><a className="service-call" href="tel:+639957629196">Call 0995-762-9196</a><a className="service-call" href="https://m.me/shamatravelandtoursofficial">Message us on Messenger</a></div></section><nav className="service-related" aria-label="Other services"><h2>Other services</h2><a href="/airport-pier-transfers/">Airport & pier transfers</a><a href="/van-rental-with-driver/">Van rental with driver</a><a href="/cebu-tour-transport/">Cebu tours & day trips</a></nav>
      </DocBody>
    </>
  );
}
