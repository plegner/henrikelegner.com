import { type Lang } from '../i18n';

export default function Recordings({ lang }: { lang: Lang }) {
  const t = (de: string, en: string) => (lang === 'de' ? de : en);

  return (
    <main>
      <h1>{t('Aufnahmen', 'Recordings')}</h1>
      <div className="row">
        <div className="grow">
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/XH7GrqyMcd4?rel=0"
              frameBorder="0"
              allowFullScreen
            />
          </div>
          <p style={{ marginBottom: 24 }}>
            <strong>Raste Krieger, Krieg ist aus</strong>, Felix Mendelssohn
            <br />
            <em>Henrike Legner, Gerold Huber</em>
          </p>
        </div>
        <div className="grow">
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/mXrv2xrP7AI?rel=0"
              frameBorder="0"
              allowFullScreen
            />
          </div>
          <p style={{ marginBottom: 24 }}>
            <strong>Schilflied aus 6 Lieder</strong>, Felix Mendelssohn
            <br />
            <em>Henrike Legner, Gerold Huber</em>
          </p>
        </div>
        <div className="grow">
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/E5WlVb-0vuQ?rel=0"
              frameBorder="0"
              allowFullScreen
            />
          </div>
          <p style={{ marginBottom: 24 }}>
            <strong>Gelosia, tu già rendi</strong>, Ottone in villa, Antonio Vivaldi
            <br />
            <em />
          </p>
        </div>
        <div className="grow">
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/sGRf4e2NS7g?rel=0"
              frameBorder="0"
              allowFullScreen
            />
          </div>
          <p style={{ marginBottom: 24 }}>
            <strong>Gozaba el pecho mío</strong>, Iphigenia en Tracia, José de Nebra
            <br />
            <em />
          </p>
        </div>
        <div className="grow" style={{ width: 380 }}>
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/JFB7KSgQ54I?rel=0"
              frameBorder="0"
              allowFullScreen
            />
          </div>
          <p style={{ marginBottom: 24 }}>
            <strong>Ausschnitte aus Hänsel und Gretel</strong>, Humperdinck
            <br />
            <em>
              Neujahrskonzert des HSO München, 17. Januar 2025, Großer Konzertsaal der HMTM, mit dem
              HSO München und Projektchor Hänsel und Gretel unter Leitung von Marcus Bosch
            </em>
          </p>
        </div>
        {false && (
          <>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/uBMFerpOPkU?rel=0"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Gozaba el pecho mío</strong>, Iphigenia en Tracia, José de Nebra
                <br />
                <em />
              </p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/Xq7dnZNZqok?rel=0"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Oh! Had I Jubal’s Lyre</strong>, Joshua, HWV 64, Georg Friedrich Händel
                <br />
                <em />
              </p>
            </div>
          </>
        )}
        <div className="grow" style={{ width: 380 }}>
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/ZtiB11G1Vbw?start=1039&end=1310?rel=0"
              frameBorder="0"
              allowFullScreen
            />
          </div>
          <p style={{ marginBottom: 24 }}>
            <strong>Blute nur</strong>, Matthäus-Passion, Johann Sebastian Bach
            <br />
            <em>
              Mit dem Barockorchester des Instituts für Historische Aufführungspraxis der Hochschule
              für Musik und Theater München, 16. November 2025, Isarphilharmonie, Gasteig
            </em>
          </p>
        </div>
        {false && (
          <>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/TDL86EfejIk?rel=0"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Da tempeste il legno infranto</strong>, Giulio Cesare, G.F. Handel
                <br />
                <em />
              </p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/jGxEj5NVPLM?rel=0"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Perdonate, signor mio</strong>, Il Matrimonio segreto, Cimarosa
                <br />
                <em />
              </p>
            </div>
          </>
        )}
      </div>
      {false && (
        <>
          <div className="row">
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/-bPbh7Mo__I"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Una donna a quindici anni</strong> (Despina, Così fan tutte), Mozart
                <br />
                <em>
                  Live recording AVO 2024, Theaterakademie August Everding, Pianist Nathan Harris
                </em>
              </p>
            </div>
          </div>
        </>
      )}
      {false && (
        <>
          <div className="row">
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/aaUvIMTPDpw"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Guitare</strong>, WD 79, Bizet
                <br />
                <em>
                  Live recording of the final rehearsal for the Klassik Sommerfestival Ettal, August
                  2023
                </em>
              </p>
              <em>Henrike Legner (soprano), Hiroko Utsumi (piano)</em>
              <br />
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/FpyJgWBngto"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Auf Flügeln des Gesanges</strong>, Mendelssohn
              </p>
              <br />
              <em>Henrike Legner (soprano), XXX (piano)</em>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/0zySw0TLH4Y"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Toothbrush time</strong>, Cabaret songs, W Bolcom
              </p>
              <br />
              <em>Henrike Legner (soprano), XXX (piano)</em>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/GY4A4iMOMqE"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Air de la Folie</strong>, Rameau
                <br />
                <em>Live recording GesangsArt</em>
              </p>
              <em>Henrike Legner (soprano), XXX (piano)</em>
            </div>
          </div>
        </>
      )}
      {false && (
        <>
          <div className="row">
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/fFCSF3b-8ns"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p style={{ marginBottom: 24 }}>
                <strong>Tornami a vagheggiar (Alcina)</strong>
                <br />
                George Frideric Handel
                <br />
                September 2018
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/xf6nC2351aE"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Chacun le sait – Marie</strong>
                <br />
                La Fille du régiment
                <br />
                Gaetano Donizetti
                <br />
                May 2022
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/oNsZNhhVikE"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Exsultate jubilate</strong>
                <br />
                Wolfgang Amadeus Mozart
                <br />
                January 2021
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/2KndOvMfSiU"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Da tempeste il legno infranto (Giulio Cesare)</strong>
                <br />
                George Frideric Handel
                <br />
                May 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/ttpq4mKg6QM"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Deh vieni non tardar (Le Nozze di Figaro, Susanna)</strong>
                <br />
                Wolfgang Amadeus Mozart
                <br />
                May 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/i7biIWiPP2Q"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Da tempeste il legno infranto (Giulio Cesare)</strong>
                <br />
                George Frideric Handel
                <br />
                May 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/Qvai_3qIPoQ"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>O sleep, why dost thou leave me</strong>
                <br />
                George Frideric Handel
                <br />
                April 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/2KndOvMfSiU"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Da tempeste il legno infranto (Giulio Cesare)</strong>
                <br />
                George Frideric Handel
                <br />
                May 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/I0xtgk6WYo0"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>As when the dove laments her love (Acis and Galatea)</strong>
                <br />
                George Frideric Handel
                <br />
                June 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/30b4kmRu3EE"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Der Hirt auf dem Felsen</strong>
                <br />
                Franz Schubert
                <br />
                May 2020
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/1SLLF6RdVVU"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Nun beut die Flur (Die Schöpfung)</strong>
                <br />
                Joseph Haydn
                <br />
                June 2019
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/IXYtNkSrGc4"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>La Regata Veneziana</strong>
                <br />
                Gioachino Rossini
                <br />
                June 2019
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/RMyLtCYox50"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Da tempeste il legno infranto (Giulio Cesare) – Dance</strong>
                <br />
                George Frideric Handel
                <br />
                June 2019
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/t9v9qDMLp7I"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Exsultate, Jubilate</strong>
                <br />
                Wolfgang Amadeus Mozart
                <br />
                Burgate Sinfonia, conducted by Alain Judd
                <br />
                December 2016
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/ygxF4d7vD40"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Laudate Dominum (Vesperae Solennes)</strong>
                <br />
                Wolfgang Amadeus Mozart
                <br />
                Burgate Singers and Sinfonia, conducted by Alain Judd
                <br />
                December 2016
              </p>
            </div>
            <div className="grow">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/WyJ3R0CS2fc"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Nulla in Mundo Pax Sincera</strong>
                <br />
                Antonio Vivaldi
                <br />
                October 2013
              </p>
            </div>
            <div className="grow" style={{ maxWidth: 448 }}>
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/CHTo5rvn3Sw"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <p>
                <strong>Rondo Capriccioso, op 14</strong>
                <br />
                Felix Mendelssohn
                <br />
                October 2016
              </p>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
