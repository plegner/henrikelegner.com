import type { Lang } from '../i18n';

export default function Cd({ lang }: { lang: Lang }) {
  return (
    <main className="wide">
      <h1>Von der Liebe Zaubermacht CD</h1>
      <div className="row">
        <div>
          <div style={{ position: 'sticky', top: 90 }}>
            <img alt="CD Cover" src="/images/cd.jpg" width="280" height="280" />
            <div className="cd-links">
              <a
                className="btn"
                href="https://www.amazon.de/dp/B0FN76QGGP"
                target="_blank"
                title="Amazon"
              >
                <img src="/images/amazon.png" width="40" height="40" />
              </a>
              {false && (
                <>
                  <a
                    className="btn"
                    href="https://www.genuin.de/_new/cd_1.php?cd=GEN25946"
                    target="_blank"
                    title="Genuin"
                  >
                    <img src="/images/genuin.png" width="30" height="30" />
                  </a>
                </>
              )}
              <a
                className="btn"
                href="https://open.spotify.com/artist/0XqSowxKRF1SIldBa4NNRV"
                target="_blank"
                title="Spotify"
              >
                <img src="/images/spotify.png" width="40" height="40" />
              </a>
              <a
                className="btn"
                href="https://classical.music.apple.com/de/album/1832427558"
                target="_blank"
                title="Apple Music"
              >
                <img src="/images/apple.png" width="40" height="40" />
              </a>
              <a
                className="btn"
                href="https://www.youtube.com/playlist?list=OLAK5uy_neSwYZjNILEI4GsuU7bIxm4f8q35r89OY"
                target="_blank"
                title="YouTube"
              >
                <img src="/images/youtube.png" width="40" height="40" />
              </a>
              <a
                className="btn"
                href="https://music.amazon.com/albums/B0FL4P7HK9"
                target="_blank"
                title="Amazon Music"
              >
                <img src="/images/amazon-music.jpg" width="40" height="40" />
              </a>
            </div>
          </div>
        </div>
        <div className="grow">
          {lang === 'de' ? (
            <>
              <p>
                Henrike Legner präsentiert ihr Debütalbum bei{' '}
                <a
                  href="https://www.genuinclassics.com/gen25946-von-der-liebe-zaubermacht-love-s-magic-power"
                  target="_blank"
                >
                  GENUIN Classics
                </a>
                , mit einem außergewöhnlichen Repertoire romantischer Lieder, deren kleine Schätze
                immer wieder aufs Neue begeistern: Ausgewählte Lieder von Felix Mendelssohn,
                darunter die schönsten aus seinem Nachlass, sind auf diesem Album vereint.
              </p>
              <p>
                <img
                  alt="Schallplattenpreis"
                  src="/images/schallplattenpreis.jpg"
                  width="100"
                  height="100"
                  style={{ float: 'right', marginLeft: 12 }}
                />
                Das Album wurde für den Preis der Deutschen Schallplattenkritik in der Kategorie{' '}
                <em>Klassisches Lied und Vokalrecital</em> nominiert, und steht auf der{' '}
                <a
                  href="https://www.schallplattenkritik.de/bestenlisten/longlist/longlist-12026"
                  target="_blank"
                >
                  aktuellen Longlist 1/2026
                </a>
                .
              </p>
              <p>
                Johannes Schmitz schreibt in <a href="/images/fono-forum.pdf">Fono Forum</a>:{' '}
                <em>
                  „Barockglänzend, sakralbrillant, mädchenhaft klar singt Henrike Legner diese
                  erzromantischen Lieder. Mit kontrollierter Zurückhaltung, musizierend, nicht
                  rezitierend. Aber schon mit innerer Weite, lebendigen Spannungsbögen, kluger
                  Phrasierung und dem Mut, die Stimme weit zurückzunehmen, wo es die Musik stärker
                  macht. Ein großes Talent, dessen sich auch Gerold Huber angenommen hat, der die
                  junge Sängerin hier begleitet.“
                </em>
              </p>
            </>
          ) : (
            <>
              <p>
                Henrike Legner presents her debut album on{' '}
                <a
                  href="https://www.genuinclassics.com/gen25946-von-der-liebe-zaubermacht-love-s-magic-power"
                  target="_blank"
                >
                  GENUIN Classics
                </a>
                , with an exceptional repertoire of Romantic songs whose small treasures delight
                again and again: selected songs by Felix Mendelssohn, including the most beautiful
                ones from his estate, are brought together on this album.
              </p>
              <p>
                <img
                  alt="Schallplattenpreis"
                  src="/images/schallplattenpreis.jpg"
                  width="100"
                  height="100"
                  style={{ float: 'right', marginLeft: 12 }}
                />
                The album was nominated for the German Record Critics’ Award (Preis der Deutschen
                Schallplattenkritik) in the category <em>Classical Song and Vocal Recital</em>, and
                is on the{' '}
                <a
                  href="https://www.schallplattenkritik.de/bestenlisten/longlist/longlist-12026"
                  target="_blank"
                >
                  current Longlist 1/2026
                </a>
                .
              </p>
              <p>
                Johannes Schmitz writes in <a href="/images/fono-forum.pdf">Fono Forum</a>:{' '}
                <em>
                  “Henrike Legner sings these arch-Romantic songs with baroque brilliance, sacred
                  radiance and girlish clarity. With controlled restraint, making music rather than
                  reciting. Yet already with inner breadth, vivid arcs of tension, intelligent
                  phrasing and the courage to pull the voice far back where it makes the music
                  stronger. A great talent, whom Gerold Huber has also taken under his wing and who
                  accompanies the young singer here.”
                </em>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
