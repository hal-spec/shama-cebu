import { useRef } from 'react';
import { FAQ } from '../data/content';
import { prefersReducedMotion, useReveal } from '../lib/motion';

export default function About() {
  const copy = useRef<HTMLDivElement>(null);
  const faq = useRef<HTMLDivElement>(null);
  useReveal(copy);
  useReveal(faq);

  return (
    <section id="about" className="bg-pale">
      <div className="wrap section grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(32px,5vw,72px)] max-lg:grid-cols-1">
        <div ref={copy} className="[&>p]:mb-4 [&>p]:max-w-[60ch] [&>p]:text-body [&>p:last-child]:mb-0">
          <span className="label">About SHAMA</span>
          <h2 className="mb-5">Cebu-based since 2023.</h2>
          <p>Established in 2023, SHAMA Travel and Tours is a Cebu-based car and van rental business providing reliable and flexible transportation services for locals, tourists, families, and corporate clients.</p>
          <p>We offer self-drive car rentals and private transportation with experienced drivers. From airport transfers and city tours to provincial trips, business travel, weddings, and special events, we help customers find the right vehicle for their journey.</p>
          <p>Our team communicates in English, Filipino, and Cebuano, making travel coordination easier for both local and international customers.</p>
        </div>
        <div ref={faq} className="faq" id="faq" onClick={onFaqClick}>
          <h2 className="mb-5 text-[clamp(1.6rem,2.2vw,2.2rem)] tracking-[-.04em]">Frequently asked questions</h2>
          {FAQ.map(cat => (
            <details key={cat.title} className="faq-cat">
              <summary>{cat.title}</summary>
              <div className="pb-2.5 pl-4">
                {cat.items.map(item => (
                  <details key={item.q} className="faq-q">
                    <summary>{item.q}</summary>
                    <p className="mb-3 max-w-[62ch] text-body">{item.a}</p>
                  </details>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * FAQ accordion: one category open at a time, with a smooth height animation. The details
 * elements stay native, so the text is always in the page and works without JavaScript.
 */
function onFaqClick(event: React.MouseEvent<HTMLDivElement>) {
  const faq = event.currentTarget;
  const summary = (event.target as Element).closest('summary');
  if (!summary || !faq.contains(summary)) return;
  event.preventDefault();
  const el = summary.parentElement as HTMLDetailsElement;
  const opening = !el.open || Boolean(el.dataset.closing);
  if (opening && el.classList.contains('faq-cat')) {
    faq.querySelectorAll<HTMLDetailsElement>('.faq-cat[open]').forEach(other => {
      if (other !== el && !other.dataset.closing) animate(other, false);
    });
  }
  animate(el, opening);
}

function animate(el: HTMLDetailsElement, open: boolean) {
  const summary = el.querySelector(':scope > summary')!;
  const start = el.getBoundingClientRect().height;
  el.getAnimations().forEach(a => a.cancel());
  if (open) { delete el.dataset.closing; el.open = true; } else { el.dataset.closing = '1'; }
  const end = open ? el.getBoundingClientRect().height : summary.getBoundingClientRect().height;
  const finish = () => { if (!open && el.dataset.closing) { el.open = false; delete el.dataset.closing; } };
  if (prefersReducedMotion() || Math.abs(end - start) < 1) return finish();
  const duration = Math.min(420, 220 + Math.abs(end - start) * 0.35);
  const anim = el.animate({ height: [start + 'px', end + 'px'] }, { duration, easing: 'cubic-bezier(.22,1,.36,1)' });
  anim.onfinish = finish;
}
