import fs from 'fs';
import path from 'path';
import { Fragment, type ReactNode } from 'react';
import { isMap, parseDocument, type Scalar, type YAMLSeq } from 'yaml';
import { type Lang, localize } from '../i18n';
import Tabs from '../tabs';

type CalendarEvent = {
  title: string;
  date: string | string[];
  image: string;
  details?: string[];
  link?: string;
  tickets?: string;
};

/** Reads content/calendar.yaml at build time. Tabs keep the order of the file (even for year keys). */
function loadCalendar() {
  const file = fs.readFileSync(path.join(process.cwd(), 'content/calendar.yaml'), 'utf8');
  const doc = parseDocument(file);
  if (!isMap(doc.contents)) throw new Error('calendar.yaml must contain a map of tabs');
  return doc.contents.items.map((pair) => ({
    key: String((pair.key as Scalar).value),
    events: ((pair.value as YAMLSeq | null)?.toJSON() ?? []) as CalendarEvent[],
  }));
}

function tabId(key: string) {
  return /^\d+$/.test(key) ? `y${key}` : key;
}

function tabLabel(key: string, lang: Lang) {
  if (key === 'upcoming') return lang === 'de' ? 'Kommend' : 'Upcoming';
  if (key === 'older') return lang === 'de' ? 'Älter' : 'Older';
  return key;
}

/** Renders text with line breaks. */
function Text({ text }: { text: string }) {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}

function Link({ href, lang, children }: { href: string; lang: Lang; children: ReactNode }) {
  if (href.startsWith('/')) return <a href={localize(lang, href)}>{children}</a>;
  return (
    <a href={href} target="_blank">
      {children}
    </a>
  );
}

function Event({ event, lang }: { event: CalendarEvent; lang: Lang }) {
  const dates = Array.isArray(event.date) ? event.date : [event.date];
  const more = lang === 'de' ? 'Mehr Informationen' : 'More information';

  return (
    <div className="event">
      <img src={`/images/${event.image}`} width="80" />
      <h3>
        <Text text={event.title} />
      </h3>
      {dates.map((date, i) => (
        <p className="meta" key={i}>
          <Text text={date} />
        </p>
      ))}
      {event.details?.map((detail, i) => (
        <p key={i}>
          <Text text={detail} />
        </p>
      ))}
      {(event.link || event.tickets) && (
        <p>
          {event.link && (
            <Link href={event.link} lang={lang}>
              {more}
            </Link>
          )}
          {event.link && event.tickets && ' • '}
          {event.tickets && (
            <Link href={event.tickets} lang={lang}>
              Tickets
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

export default function Calendar({ lang }: { lang: Lang }) {
  const tabs = loadCalendar();

  return (
    <main>
      <h1>{lang === 'de' ? 'Kalender' : 'Calendar'}</h1>
      <div className="tabs">
        {tabs.map(({ key }, i) => (
          <a key={key} href={`#${tabId(key)}`} className={i === 0 ? 'active' : undefined}>
            {tabLabel(key, lang)}
          </a>
        ))}
      </div>
      {tabs.map(({ key, events }, i) => (
        <div key={key} id={tabId(key)} className={i === 0 ? 'tab active' : 'tab'}>
          {events.map((event, j) => (
            <Event key={j} event={event} lang={lang} />
          ))}
        </div>
      ))}
      <Tabs />
    </main>
  );
}
