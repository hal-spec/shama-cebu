import { useEffect, useRef, useState } from 'react';
import { EMAIL, FACEBOOK, INSTAGRAM, PHONES, SMS_BODY, defaultMailto, inquiryMailto } from '../data/contact';
import { useBooking } from '../lib/booking';
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, ViberIcon } from './icons';

type Menu = 'phone' | 'viber' | null;

/**
 * Contact icons. The phone and Viber icons open a small menu with both numbers (one menu at a
 * time; a click outside or Esc closes it). In the footer the icons are smaller and the menus
 * open upwards; in the booking panel they open downwards.
 */
export default function ContactReach({ variant }: { variant: 'footer' | 'panel' }) {
  const { inquiry } = useBooking();
  const [menu, setMenu] = useState<Menu>(null);
  const root = useRef<HTMLDivElement>(null);
  const footer = variant === 'footer';

  useEffect(() => {
    if (!menu) return;
    const onClick = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setMenu(null); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault(); // keep the booking panel open: Esc closes the menu first
      e.stopPropagation();
      setMenu(null);
      root.current?.querySelector<HTMLElement>(`[data-menu="${menu}"] summary`)?.focus();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey, true);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey, true); };
  }, [menu]);

  const icon = footer
    ? 'size-10 pointer-coarse:size-11 [&_svg]:size-[18px]'
    : 'size-[52px] [&_svg]:size-[26px]';
  const button =
    `grid place-items-center rounded-full border border-[#646467] bg-[#19191b] text-white cursor-pointer no-underline ${icon} ` +
    'hover:bg-[#f7f7f7] hover:text-[#141414] motion-safe:transition-[translate,scale,background-color,color] motion-safe:duration-(--hover-time) ' +
    'motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-96 focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-3';
  const openButton = '[details[open]>&]:bg-[#f7f7f7] [details[open]>&]:text-[#141414]';
  const menuBox =
    'number-menu absolute left-0 z-2 min-w-max rounded-[14px] bg-white p-[5px] text-[#181818] shadow-[0_5px_22px_#0004] ' +
    (footer ? 'bottom-[calc(100%_+_8px)]' : 'top-[calc(100%_+_6px)]');
  const menuLink = 'flex min-h-11 items-center rounded-[9px] px-[13px] no-underline tabular-nums hover:bg-[#eee] focus-visible:bg-[#eee]';

  const toggle = (which: Exclude<Menu, null>) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(m => (m === which ? null : which));
  };

  return (
    <div
      ref={root}
      className={`reach flex items-center ${footer ? 'gap-2' : 'gap-3 text-[#f7f7f7]'} ${!footer && menu ? 'pb-[104px]' : ''}`}
    >
      <div className={`flex ${footer ? 'gap-2' : 'gap-3'}`}>
        <details className="relative" open={menu === 'phone'} data-menu="phone">
          <summary className={`${button} ${openButton}`} aria-label="Call or text SHAMA" title="Call or text" onClick={toggle('phone')}>
            <PhoneIcon />
          </summary>
          <div className={menuBox}>
            {PHONES.map(({ display, e164 }, i) => (
              <div key={e164} className={`flex items-center gap-1 px-[5px] ${i ? 'border-t border-[#ddd]' : ''}`}>
                <strong className="text-[.92rem] max-tab:text-base">{display}</strong>
                <a className={`${menuLink} px-2`} href={`tel:${e164}`} aria-label={`Call ${display}`}>Call</a>
                <a className={`${menuLink} px-2`} href={`sms:${e164}?&body=${SMS_BODY}`} aria-label={`Text ${display}`}>Text</a>
              </div>
            ))}
          </div>
        </details>
        <details className="relative" open={menu === 'viber'} data-menu="viber">
          <summary className={`${button} ${openButton}`} aria-label="Viber" title="Viber" onClick={toggle('viber')}>
            <ViberIcon />
          </summary>
          <div className={menuBox}>
            {PHONES.map(({ display, e164 }) => (
              <a key={e164} className={menuLink} href={`viber://chat?number=${encodeURIComponent(e164)}`} aria-label={`Viber ${display}`}>{display}</a>
            ))}
          </div>
        </details>
      </div>
      <div className={`flex ${footer ? 'gap-2' : 'gap-3'}`}>
        <a className={button} aria-label={`Email ${EMAIL}`} title={`Email ${EMAIL}`} href={inquiry ? inquiryMailto(inquiry) : defaultMailto()}>
          <MailIcon />
        </a>
        <a className={button} aria-label="SHAMA Travel and Tours on Facebook" title="SHAMA Travel and Tours on Facebook" href={FACEBOOK}>
          <FacebookIcon />
        </a>
        <a className={button} aria-label="SHAMA Travel and Tours on Instagram" title="SHAMA Travel and Tours on Instagram" href={INSTAGRAM}>
          <InstagramIcon />
        </a>
      </div>
    </div>
  );
}
