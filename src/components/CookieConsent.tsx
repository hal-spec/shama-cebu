import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { analyticsEnabled, choose, consentStore, openCookieBar } from '../lib/analytics';

/**
 * Cookie bar: Google Analytics and Plerdy stay off until the visitor accepts.
 * It slides in from the bottom; the choice is remembered for 12 months.
 */
/** The Cookie settings button that reopened the bar, so focus can go back to it. */
let reopenedFrom: HTMLElement | null = null;

/** The bar is closing with focus on its button: hand focus back to Cookie settings, else to the main content. */
function leaveBar(back: HTMLElement | null) {
  const main = document.querySelector<HTMLElement>('main');
  const to = back?.isConnected ? back : main;
  if (to === main && main && !main.hasAttribute('tabindex')) main.tabIndex = -1;
  to?.focus({ preventScroll: true });
}

export function CookieBar() {
  const open = useSyncExternalStore(consentStore.subscribe, consentStore.get, consentStore.getServer);
  const [shown, setShown] = useState(open); // stays mounted while it slides out
  const [entered, setEntered] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      setShown(true);
      // Two frames so the starting position is painted before the transition.
      let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => setEntered(true)); });
      return () => cancelAnimationFrame(id);
    }
    setEntered(false);
    const t = setTimeout(() => setShown(false), 400);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    // Reopened from "Cookie settings": move focus into the bar. Not when it first appears on arrival.
    if (open && shown && reopenedFrom) {
      returnTo.current = reopenedFrom;
      reopenedFrom = null;
      bar.current?.querySelector('button')?.focus({ preventScroll: true });
    }
  }, [open, shown]);

  if (!shown) return null;
  return (
    <section
      ref={bar}
      aria-label="Cookie choice"
      className={
        'cookie-bar fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-900 mx-auto flex max-w-[760px] items-center gap-x-5 gap-y-3 rounded-[14px] border border-[#333] bg-ink py-3.5 pr-4 pl-5 text-[.875rem] leading-[1.45] text-[#f2f2f0] shadow-[0_10px_30px_rgba(0,0,0,.28)] ' +
        'transition-[transform,opacity] duration-350 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ' +
        'max-[600px]:gap-x-3 max-[600px]:py-3 max-[600px]:pr-3 max-[600px]:pl-3.5 max-[600px]:text-[.8125rem] max-[600px]:leading-[1.4] ' +
        (entered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0')
      }
    >
      <p className="m-0 flex-1">
        We use Google Analytics and Plerdy to see how visitors use our website. They stay off unless you accept.{' '}
        <a className="underline underline-offset-3" href="/privacy-policy/#website">Privacy Policy</a>
      </p>
      <div className="flex shrink-0 gap-2 max-[600px]:flex-col max-[600px]:gap-1.5" /* phones: stacked beside the text, so the bar stays short */>
        {(['granted', 'denied'] as const).map(choice => (
          <button
            key={choice}
            type="button"
            className="min-h-10 min-w-24 cursor-pointer rounded-full border border-[#f2f2f0] bg-[#f2f2f0] px-[18px] text-[.875rem] leading-none font-semibold text-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white max-[600px]:min-w-[92px] max-[600px]:text-[.9375rem]"
            onClick={() => { choose(choice); leaveBar(returnTo.current); }}
          >
            {choice === 'granted' ? 'Accept' : 'Decline'}
          </button>
        ))}
      </div>
    </section>
  );
}

/** Reopens the cookie bar. Hidden until JavaScript runs and only when analytics is configured. */
export function CookieSettingsButton({ className, children }: { className?: string; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(analyticsEnabled()), []);
  return (
    <button type="button" className={className} hidden={!ready} onClick={e => { e.preventDefault(); reopenedFrom = e.currentTarget; openCookieBar(); }}>
      {children}
    </button>
  );
}
