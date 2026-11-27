import { type Lang } from '../i18n';

export default function Repertoire({ lang }: { lang: Lang }) {
  const t = (de: string, en: string) => (lang === 'de' ? de : en);

  return (
    <main>
      <h1>Repertoire</h1>
      <h2>{t('Konzert', 'Concert')}</h2>
      <div className="columns">
        <p>
          <strong>
            Johann Sebastian Bach
            <br />
          </strong>
          {t('Johannespassion', 'St John Passion')}
          <br />
          {t('Matthäuspassion', 'St Matthew Passion')}
          <br />
          {t('Weihnachtsoratorium', 'Christmas Oratorio')}
          <br />
          Jauchzet Gott in allen Landen
          <br />
          {t('Kaffeekantate', 'Coffee Cantata')}
          <br />
          {t('Hochzeitskantate', 'Wedding Cantata')}
        </p>
        <p>
          <strong>
            Wolfgang Amadeus Mozart
            <br />
          </strong>
          Exsultate jubilate
          <br />
          Vesperae Solennes
          <br />
          Missa longa
          <br />
          Missa brevis
          <br />
          {t('Krönungsmesse', 'Coronation Mass')}
          <br />
          {t('Diverse Konzertarien', 'Various concert arias')}
        </p>
        <p>
          <strong>
            {t('Georg Friedrich Händel', 'George Frideric Handel')}
            <br />
          </strong>
          Messiah
          <br />
          Gloria
        </p>
        <p>
          <strong>
            Joseph Haydn
            <br />
          </strong>
          {t('Schöpfung', 'The Creation')}
          <br />
          {t('Nelson Messe', 'Nelson Mass')}
        </p>
        <p>
          <strong>
            G.B. Pergolesi
            <br />
          </strong>
          Stabat Mater
        </p>
        <p>
          <strong>
            Camille Saint-Saëns
            <br />
          </strong>
          Oratorio de Noël
        </p>
        <p>
          <strong>
            John Rutter
            <br />
          </strong>
          {t(
            'Magnificat für Sopran, Chor und Orchester',
            'Magnificat for soprano, choir and orchestra',
          )}
        </p>
        <p>
          <strong>
            Franz Schubert
            <br />
          </strong>
          Hirte auf dem Felsen
        </p>
        <p>
          <strong>
            Antonio Vivaldi
            <br />
          </strong>
          Nulla in mundo pax sincera
        </p>
      </div>
      <h2>{t('Lied', 'Art Song')}</h2>
      <p>
        Beethoven, Brahms, Bizet, Bolcom, Irving Berlin, Britten, Debussy, Fauré, Mozart,
        Mendelssohn, Poulenc, Rossini, Robert und Clara Schumann, Richard Strauss, Jeanine
        Tesori/Dick Scanlan, Walton, Wolf, Vivier
      </p>
      <h2>{t('Oper', 'Opera')}</h2>
      <div className="columns">
        <p>
          <strong>{t('Gretel, Taumännchen, Sandmännchen', 'Gretel, Dew Fairy, Sandman')}</strong>
          <br />
          Hänsel und Gretel (Humperdinck)
        </p>
        <p>
          <strong>Nerea</strong>
          <br />
          Achill unter den Mädchen (Wolfgang-Andreas Schultz)
        </p>
        <p>
          <strong>{t('Kammerjungfrau', 'Chambermaid')}</strong>
          <br />
          Die Gänsemagd (Iris ter Shiphorst)
        </p>
        <p>
          <strong>Ginevra</strong>
          <br />
          Ariodante (Handel)
        </p>
        <p>
          <strong>Sole, Alinda</strong>
          <br />
          Giasone (Cavalli)
        </p>
        <p>
          <strong>Drusilla</strong>
          <br />
          L’Incoronazione di Poppea (Monteverdi)
        </p>
        <p>
          <strong>Susanna</strong>
          <br />
          Le Nozze di Figaro (Mozart, English)
        </p>
        <p>
          <strong>Cinderella</strong>
          <br />
          Cinderella (Peter Maxwell Davies)
        </p>
        <p>
          <strong>Morgana</strong>
          <br />
          Alcina (Handel) *
        </p>
        <p>
          <strong>Semele</strong>
          <br />
          Semele (Handel) *
        </p>
        <p>
          <strong>Cleopatra</strong>
          <br />
          Giulio Cesare (Handel) *
        </p>
        <p>
          <strong>Despina</strong>
          <br />
          Così fan tutte (Mozart) *
        </p>
        <p>
          <strong>Zerlina</strong>
          <br />
          Don Giovanni (Mozart) *
        </p>
        <p>
          <strong>Ismene, Aspasia</strong>
          <br />
          Mitridate, re di Ponto (Mozart) *
        </p>
        <p>
          <strong>Norina</strong>
          <br />
          Don Pasquale (Donizetti) *
        </p>
      </div>
      <p>
        <em>
          {t(
            '* Rollen teilweise oder vollständig einstudiert (nicht aufgeführt)',
            '* Roles partly or fully studied (not performed)',
          )}
        </em>
      </p>
    </main>
  );
}
