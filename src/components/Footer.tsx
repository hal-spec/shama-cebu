import { inquiryText, useBooking } from '../lib/booking';
import { CookieSettingsButton } from './CookieConsent';
import ContactReach from './ContactReach';

const NAV = [
  { title: 'Explore', links: [['#fleet', 'Our fleet'], ['#services', 'Rental services'], ['#packages', 'Trip packages'], ['#shama-experience', 'How to book'], ['/about/', 'About SHAMA'], ['#faq', 'FAQ'], ['/contact/', 'Contact us']] },
  { title: 'Services', links: [['/airport-pier-transfers/', 'Airport & pier transfers'], ['/van-rental-with-driver/', 'Van rental with driver'], ['/self-drive-car-rental/', 'Self-drive car rental'], ['/cebu-tour-transport/', 'Cebu tours & day trips']] },
  { title: 'Booking & policies', links: [['/booking-terms/', 'Booking Terms & Conditions'], ['/booking-terms/#cancellation', 'Cancellations & refunds'], ['/privacy-policy/', 'Privacy Policy']] },
];

const dot = "before:mx-2.5 before:inline-block before:text-[#999] before:no-underline before:content-['·'] max-[480px]:before:content-none";

export default function Footer({ home = true }: { home?: boolean }) {
  const { inquiry } = useBooking();

  return (
    <footer className="border-t border-[#ddd] bg-footer text-graphite">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(232px,1.15fr)_minmax(0,3fr)] items-start gap-x-[clamp(28px,4vw,56px)] gap-y-7 pt-[clamp(32px,4vw,48px)] pb-[clamp(24px,3vw,32px)] max-lg:grid-cols-1">
          <div className="flex flex-col items-start gap-5">
            <a href={home ? '#home' : '/'}>
              <img className="block h-auto w-[145px]" src="/shama-footer-logo.webp" alt="SHAMA Travel and Tours home" width={145} height={67} loading="lazy" decoding="async" />
            </a>
            <div id={home ? 'contact' : undefined} className="flex min-w-0 scroll-my-6 flex-col items-start" role="group" aria-label="Contact SHAMA">
              <h2 className="mb-2.5 text-[.8125rem] leading-[1.3] font-semibold tracking-[.01em] text-[#4a4a4a]">Contact us</h2>
              <p id="selection" className="mb-2 max-w-[28ch] text-[.98rem] font-semibold text-[#333]" hidden={!inquiry} aria-live="polite">
                {inquiry ? inquiryText(inquiry) : ''}
              </p>
              <ContactReach variant="footer" />
            </div>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-3 items-start gap-x-[clamp(20px,3vw,40px)] gap-y-6 max-md:grid-cols-2 max-md:gap-y-5">
            {NAV.map(col => (
              <div key={col.title} className="grid content-start justify-items-start">
                <h2 className="mb-2 text-base leading-[1.3] font-semibold tracking-normal text-ink">{col.title}</h2>
                {col.links.map(([href, label]) => (
                  <a
                    key={href}
                    href={home || !href.startsWith('#') ? href : '/' + href /* home sections, from the other pages */}
                    className="inline-flex min-h-[29px] items-center text-[.94rem] leading-[1.35] no-underline hover:underline pointer-coarse:min-h-10 max-tab:min-h-0 max-tab:min-w-11 max-tab:py-[11px] max-tab:text-base motion-safe:transition-transform motion-safe:duration-(--hover-time) [@media(hover:hover)_and_(pointer:fine)]:motion-safe:hover:-translate-y-px"
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-y-1.5 border-t border-[#d0d0ce] pt-4 pb-5 text-center text-[.85rem] text-[#555] max-[480px]:flex-col max-tab:text-base">
          <span>© 2026 SHAMA Travel and Tours. All rights reserved.</span>
          <CookieSettingsButton className={`cursor-pointer text-graphite underline underline-offset-3 focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink max-tab:inline-flex max-tab:min-h-11 max-tab:items-center ${dot}`}>
            Cookie settings
          </CookieSettingsButton>
        </div>
      </div>
    </footer>
  );
}
