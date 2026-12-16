// Converted from the original booking-terms/index.html. Content is unchanged; the title, dates and
// introduction are in the title band, and the "On this page" list is built from TOC.
import { DocBody, SubHero, type TocItem } from '../../components/SubPage';

const TOC: TocItem[] = [
  { id: 'every-booking', label: 'For every booking' },
  { id: 'with-driver', label: 'A. Transportation with driver', sub: [{ id: 'cancellation', label: 'Cancellation and no-shows' }] },
  { id: 'self-drive', label: 'B. Self-drive rental' },
  { id: 'gps', label: 'GPS tracking' },
  { id: 'contact', label: 'Questions and contact' },
];

export default function BookingTerms() {
  return (
    <>
      <SubHero
        crumb="Booking Terms & Conditions"
        title={<>Booking terms <span className="hollow">&amp; conditions</span></>}
        meta="Effective 8 December 2026 · Last updated 8 December 2026"
        lede="These terms explain how booking, payment, cancellation and rentals work with SHAMA Travel and Tours, a car and van rental business in Cebu City. Please read the part that matches your booking before you confirm. If anything is unclear, message us and our administration team will help."
      />
      <DocBody toc={TOC}>

<section id="every-booking"><h2>For every booking</h2><ul>
<li><strong>Quotation.</strong> Tell us your travel date, pickup point, stops, destination, and the number of passengers and bags. We check availability and send a quotation.</li>
<li><strong>Reservation fee.</strong> To confirm a booking, pay a reservation fee of <strong>20% of the initial quotation</strong>.</li>
<li><strong>Payment.</strong> We accept <strong>cash, GCash and bank transfer</strong>. Please settle the remaining balance as soon as possible; our team will send the amount and payment details.</li>
<li><strong>Refunds.</strong> Where a refund applies, we pay it as soon as possible.</li>
<li><strong>Rescheduling.</strong> You may reschedule <strong>once at no charge</strong>, subject to vehicle availability. For any further change, contact our administration team to discuss your options.</li>
</ul></section>

<section id="with-driver"><h2>A. Transportation with driver</h2>
<h3>A1. Rates</h3>
<p>Trips with a driver are quoted per booking. The rate depends on the vehicle, destination, itinerary and duration of service.</p>
<ul><li><strong>All-in package:</strong> the vehicle, a driver and fuel.</li>
<li><strong>Unit and driver only:</strong> the vehicle and a driver; fuel is paid separately.</li></ul>
<h3>A2. Included and not included</h3>
<p>Parking fees and the driver’s meals and lodging are <strong>included</strong>. Toll fees and ferry fees are <strong>not included</strong> and are paid by the customer.</p>
<h3 id="cancellation">A3. Cancellation and no-shows</h3>
<p>Refunds apply to the reservation fee only, not the total quotation.</p>
<div className="table-wrap"><table><thead><tr><th scope="col">When you cancel</th><th scope="col">Reservation fee refund</th></tr></thead><tbody>
<tr><td>At least 7 days before the trip</td><td>100% refundable</td></tr>
<tr><td>3–6 days before the trip</td><td>50% refundable</td></tr>
<tr><td>1–2 days before the trip</td><td>Non-refundable</td></tr>
<tr><td>On the day of the trip</td><td>Non-refundable</td></tr>
<tr><td>No-show at pickup</td><td>The full booking amount is payable and nothing is refunded</td></tr>
</tbody></table></div>
<h3>A4. Excess time</h3>
<p>Service beyond the agreed duration is charged per hour at the rate for your vehicle and service, as stated in your quotation. Excess time of 30 minutes counts as one additional hour.</p>
</section>

<section id="self-drive"><h2>B. Self-drive rental</h2>
<p className="legal-note">This is a plain-language summary. The full self-drive terms are in the rental agreement you sign at pickup.</p>
<h3>B1. Rates</h3>
<p>Self-drive is charged <strong>per day, equal to 24 hours</strong>. A 12-hour rental is available on request, with the rate quoted separately.</p>
<h3>B2. Who can drive</h3><ul>
<li>The driver must be at least <strong>23 years old</strong> and have held a physical driver’s license for at least <strong>2 years</strong>.</li>
<li>Foreign license holders may drive for up to <strong>90 days</strong> after arriving in the Philippines; after that a Philippine license is needed. A license not in English must come with an International Driving Permit.</li>
<li>Only the drivers named in the rental agreement may drive the vehicle.</li></ul>
<h3>B3. Documents and security deposit</h3><ul>
<li>A valid ID and a valid driver’s license.</li>
<li>At least one valid government-issued ID, kept by SHAMA during the rental and returned when the rental ends.</li>
<li>A refundable <strong>security deposit equal to one day’s self-drive rate</strong> for the vehicle. It may be used for charges that arise after the rental. Deposit refunds are processed within <strong>7–15 business days</strong>.</li></ul>
<h3>B4. Pickup, return and extensions</h3><ul>
<li>You’re responsible for the vehicle from pickup until it is returned to SHAMA.</li>
<li>Return it at the agreed time and place, in the same condition, with all its accessories, and with the <strong>same fuel level</strong>. A fuel shortfall is charged, plus a ₱500 service fee.</li>
<li>To extend, ask at least <strong>1 day before</strong> the end of your rental. Extensions depend on availability and approval.</li>
<li>If a vehicle is not returned as agreed, SHAMA may recover it, with police assistance if needed, at the renter’s expense.</li></ul>
<h3>B5. Late returns</h3>
<p>Late returns are charged at <strong>10% of the daily rate per hour</strong>, with 30 minutes counting as one hour. A return more than <strong>4 hours late</strong> is charged as one extra day.</p>
<h3>B6. Where you can drive</h3>
<p>Within the <strong>Province of Cebu</strong>. Taking the vehicle outside Cebu, including by ferry, needs SHAMA’s <strong>written approval</strong> first. Without approval, the renter is responsible for all resulting costs, damage and recovery expenses.</p>
<h3>B7. Not allowed</h3><ul>
<li>Illegal activities, or carrying prohibited or illegal substances.</li>
<li>Racing, speed testing or reckless driving.</li>
<li>Driving under the influence of alcohol, drugs or anything that affects your driving.</li>
<li>Commercial transport, ride-hailing or carrying passengers for hire.</li>
<li>Letting anyone not named in the agreement drive.</li>
<li>Smoking, vaping or drinking alcohol inside the vehicle, or bringing anything that stains, smells or could damage it.</li>
<li>Repairs, modifications, or pledging the vehicle, without SHAMA’s prior consent.</li></ul>
<h3>B8. Accidents, theft and damage</h3>
<p>If there is an accident, theft or damage, immediately notify SHAMA, get a police report, take photos, and cooperate with insurance requirements. The renter is responsible for:</p><ul>
<li>an insurance participation fee of 10% of the repair cost;</li>
<li>damage caused by negligence, and losses not covered by insurance, including damage from off-road, flooded-street or waterway driving, inter-island transport, driving under the influence, intentional damage or breaking the law;</li>
<li>the vehicle’s fair market value, less any insurance payout, if it is stolen or written off because of the renter’s negligence;</li>
<li>vehicle downtime while in repair, at 50% of the daily rate per day; and</li>
<li>parking fees and traffic violations during the rental.</li></ul>
<h3>B9. Self-drive charges</h3>
<div className="table-wrap"><table><thead><tr><th scope="col">Service</th><th scope="col">Fee</th></tr></thead><tbody>
<tr><td>Vehicle delivery to you, or pick-up from you</td><td>₱1,000 each way</td></tr>
<tr><td>CCLEX toll, sedans and GL Grandia (Class 1)</td><td>₱107 per crossing, at the CCLEX rate in effect (₱107 since 1 October 2025)</td></tr>
<tr><td>Car wash</td><td>₱500</td></tr>
<tr><td>Fuel shortfall service fee</td><td>₱500, plus the fuel</td></tr>
</tbody></table></div>
<div className="table-wrap"><table><thead><tr><th scope="col">Damage or loss</th><th scope="col">Sedan</th><th scope="col">Van</th></tr></thead><tbody>
<tr><td>Scratches and dents</td><td>From ₱4,000 per panel</td><td>From ₱7,000 per panel</td></tr>
<tr><td>Dirty interior or stains</td><td>₱3,500</td><td>₱7,000</td></tr>
<tr><td>Smoke or strong odor</td><td>₱10,000</td><td>₱10,000</td></tr>
<tr><td>Tire damage</td><td>₱7,000</td><td>₱15,000</td></tr>
<tr><td>Flat tire</td><td>₱1,000</td><td>₱1,000</td></tr>
<tr><td>Lost key with remote</td><td>₱30,000</td><td>₱50,000</td></tr>
<tr><td>Lights, glass, mirrors, grille, bumper, accessories, interior damage</td><td>Assessed case by case</td><td>Assessed case by case</td></tr>
<tr><td>Towing</td><td>Depends on location</td><td>Depends on location</td></tr>
</tbody></table></div>
<h3>B10. Cancellation and no-shows</h3>
<p>The same rules as <a href="#cancellation">section A3</a> apply: a full refund of the reservation fee if you cancel at least 7 days before, 50% for 3–6 days before, no refund 1–2 days before or on the day, and the full booking amount is payable for a no-show.</p>
<h3>B11. Your rental agreement</h3>
<p>The full self-drive terms are in the rental agreement you sign at pickup, and the agreement is governed by Philippine law, with disputes brought before the proper courts of Cebu City. Please make sure the information and documents you give us are true and complete. False or altered documents may end the rental, forfeit the deposit and lead to recovery of the vehicle.</p>
</section>

<section id="gps"><h2>GPS tracking and vehicle monitoring</h2>
<p>All SHAMA vehicles are fitted with GPS tracking devices provided by Cartrack. We use vehicle monitoring for vehicle security, theft prevention and recovery, fleet management, preventing unauthorized use, and day-to-day operational monitoring. Renters must not remove, disconnect, disable, damage, obstruct or otherwise interfere with the device; self-drive renters acknowledge the tracking in their rental agreement. Our <a href="/privacy-policy/#gps">Privacy Policy</a> explains what is recorded, who can see it and how long it is kept.</p>
</section>

<section id="contact"><h2>Questions and contact</h2>
<p>For bookings, payments, changes or questions about these terms, contact SHAMA Travel and Tours:</p>
<ul><li>Phone, SMS or Viber: <a href="tel:+639171778044">0917-177-8044</a> or <a href="tel:+639957629196">0995-762-9196</a></li><li>Email: <a href="mailto:shamacebutours@gmail.com">shamacebutours@gmail.com</a></li><li>Office: Baseline Compound, R. Aboitiz St., Capitol Site, Cebu City 6000. Monday to Saturday, 8:00 AM–5:00 PM</li></ul>
<p>We may update these terms when our services or policies change. The date at the top shows the current version, and a confirmed booking follows the terms in effect when it was confirmed.</p>
</section>
<p className="legal-other">See also our <a href="/privacy-policy/">Privacy Policy</a>.</p>
      </DocBody>
    </>
  );
}
