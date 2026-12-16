import { useEffect, useState, type ReactNode } from 'react';

/**
 * Building blocks for the pages other than home (InfoPage with `framed`): a title block under
 * the site header, and a reading column with a sticky "On this page" list that marks the section on screen.
 */
export function SubHero({ crumb, title, meta, lede, children }: { crumb: string; title: ReactNode; meta?: string; lede: ReactNode; children?: ReactNode }) {
  return (
    <header className="doc-hero">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="doc-crumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="display">{title}</h1>
        {meta && <p className="doc-meta">{meta}</p>}
        <p className="doc-lede">{lede}</p>
        {children}
      </div>
    </header>
  );
}

export type TocItem = { id: string; label: string; sub?: TocItem[] };

/** Without `toc` (short pages) it is one reading column. */
export function DocBody({ toc = [], children }: { toc?: TocItem[]; children: ReactNode }) {
  const [active, setActive] = useState(toc[0]?.id);
  useEffect(() => {
    if (!toc.length) return;
    const ids = toc.flatMap(t => [t.id, ...(t.sub ?? []).map(s => s.id)]);
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    // The last heading that has passed the upper third of the screen is the current section.
    const update = () => {
      const line = innerHeight * 0.3;
      let current = ids[0];
      for (const el of els) if (el.getBoundingClientRect().top < line) current = el.id;
      setActive(current);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, [toc]);

  const link = (t: TocItem) => (
    <a href={`#${t.id}`} aria-current={active === t.id ? 'location' : undefined}>{t.label}</a>
  );
  return (
    <div className={`doc-body wrap ${toc.length ? '' : 'no-toc'}`}>
      {toc.length > 0 && <nav className="doc-toc" aria-label="On this page">
        <h2>On this page</h2>
        <ol>
          {toc.map(t => (
            <li key={t.id}>
              {link(t)}
              {t.sub && <ol>{t.sub.map(s => <li key={s.id}>{link(s)}</li>)}</ol>}
            </li>
          ))}
        </ol>
      </nav>}
      <article className="legal">{children}</article>
    </div>
  );
}
