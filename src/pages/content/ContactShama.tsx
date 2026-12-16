// Contact page: the details already used across the site (data/contact.ts) and the opening hours in the structured data.
import { DocBody, SubHero } from '../../components/SubPage';
import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, MAPS, MESSENGER, PHONES } from '../../data/contact';

export default function ContactShama() {
  return (
    <>
      <SubHero
        crumb="Contact"
        title={<>Contact SHAMA <span className="hollow">Travel and Tours</span></>}
        lede={<>
          Call, text, Viber, Messenger or email our team in English, Filipino or Cebuano. Send your travel date, pickup point,
          destination and the number of passengers, and we reply with availability and a quote.
        </>}
      >
        <div className="service-cta">
          <a className="service-book" href="/#book">Request a quote</a>
          <a className="service-call" href={MESSENGER}>Message us on Messenger</a>
        </div>
      </SubHero>
      <DocBody>
        <section>
          <h2>Phone, text and Viber</h2>
          <ul>
            {PHONES.map(p => (
              <li key={p.e164}>
                <strong>{p.display}</strong>: <a href={`tel:${p.e164}`}>Call</a> · <a href={`sms:${p.e164}`}>Text</a> ·{' '}
                <a href={`viber://chat?number=${encodeURIComponent(p.e164)}`}>Viber</a>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Email and social media</h2>
          <ul>
            <li>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li>Facebook and Messenger: <a href={FACEBOOK}>SHAMA Travel and Tours</a></li>
            <li>Instagram: <a href={INSTAGRAM}>@shamarentacar</a></li>
          </ul>
        </section>
        <section>
          <h2>Office</h2>
          <p>{ADDRESS}, Philippines. <a href={MAPS}>Open in Google Maps</a></p>
          <p>Office hours: Monday to Saturday, 8:00 am to 5:00 pm.</p>
        </section>
        <section>
          <h2>Before you book</h2>
          <p>
            A 20% reservation fee confirms your booking. See our <a href="/booking-terms/">Booking Terms & Conditions</a> and{' '}
            <a href="/booking-terms/#cancellation">cancellations and refunds</a>. <a href="/about/">About SHAMA</a>.
          </p>
        </section>
      </DocBody>
    </>
  );
}
