import fs from 'fs';
import path from 'path';
import { Fragment } from 'react';
import { parse } from 'yaml';
import type { Lang } from '../i18n';

type Recording = {
  youtube: string;
  title: string;
  composer: string;
  details?: string;
  start?: number;
  end?: number;
  wide?: boolean;
};

/** Reads content/recordings.yaml at build time. */
function loadRecordings(): Recording[] {
  const file = fs.readFileSync(path.join(process.cwd(), 'content/recordings.yaml'), 'utf8');
  return parse(file) ?? [];
}

function embedUrl({ youtube, start, end }: Recording) {
  const params = new URLSearchParams({ rel: '0' });
  if (start !== undefined) params.set('start', String(start));
  if (end !== undefined) params.set('end', String(end));
  return `https://www.youtube.com/embed/${youtube}?${params}`;
}

export default function Recordings({ lang }: { lang: Lang }) {
  const recordings = loadRecordings();

  return (
    <main>
      <h1>{lang === 'de' ? 'Aufnahmen' : 'Recordings'}</h1>
      <div className="row">
        {recordings.map((r, i) => (
          <div key={i} className="grow" style={r.wide ? { width: 380 } : undefined}>
            <div className="video-container">
              <iframe src={embedUrl(r)} frameBorder="0" allowFullScreen />
            </div>
            <p style={{ marginBottom: 24 }}>
              <strong>{r.title}</strong>, {r.composer}
              <br />
              <em>
                {r.details?.split('\n').map((line, j) => (
                  <Fragment key={j}>
                    {j > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </em>
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
