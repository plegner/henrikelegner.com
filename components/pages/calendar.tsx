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

/** Renders *italics*, [links](url) and line breaks. */
function Text({ text, lang }: { text: string; lang: Lang }) {
  const lines = text.split('\n');
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {inline(line, lang)}
    </Fragment>
  ));
}

function inline(text: string, lang: Lang): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*([^*]+)\*/g;
  let last = 0;
  for (const match of text.matchAll(regex)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[3] !== undefined) {
      parts.push(<em key={match.index}>{inline(match[3], lang)}</em>);
    } else {
      parts.push(
        <Link key={match.index} href={match[2]} lang={lang}>
          {match[1]}
        </Link>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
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
        <Text text={event.title} lang={lang} />
      </h3>
      {dates.map((date, i) => (
        <p className="meta" key={i}>
          <Text text={date} lang={lang} />
        </p>
      ))}
      {event.details?.map((detail, i) => (
        <p key={i}>
          <Text text={detail} lang={lang} />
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
