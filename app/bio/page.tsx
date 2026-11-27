import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('Biografie');

export default function BioPage() {
  return (
    <main className="wide">
      <h1>Biografie</h1>
      <a className="flag" href="/bio-en" title="English Version">
        <img src="/images/gb.png" alt="" width="36" height="36" />
      </a>
      <div className="row right">
        <div className="grow bio" style={{ lineHeight: '1.6' }} lang="de">
          <p>
            Die Sopranistin Henrike Legner ist laut der Süddeutschen Zeitung eine{' '}
            <strong>„Verheißung für das Barockfach“</strong>. Dies spiegelt ihr besonderes Interesse
            am Konzertrepertoire wider, das sowohl große Oratorien, Kantaten und Messen (von Bach,
            Händel, Haydn, Mozart) als auch das klassische Kunstlied umfasst.
          </p>
          <p>
            Die junge Sängerin verbindet eine enge Zusammenarbeit mit dem Pianisten{' '}
            <strong>Gerold Huber</strong>. Gemeinsam mit ihm gab sie zahlreiche Liederabende (u.a.
            bei den Tutzinger Brahmstage, dem Liedsalon München, am Richard-Strauss-Institut in
            Garmisch-Partenkirchen und in der Allerheiligen Hofkirche in München). Oktober 2025
            veröffentlichten sie eine CD mit teilweise unbekannten Liedern von Felix Mendelssohn bei{' '}
            <strong>GENUIN classics</strong>, die für den{' '}
            <strong>Preis der Deutschen Schallplattenkritik</strong> nominiert wurde. Darüber hinaus
            gab sie Liederabende mit dem Pianisten James Cheung (u.a. London, Elmau).
          </p>
          <p>
            Als Solistin konzertierte sie u.a. mit dem Ensemble des WDR-Funkhausorchester und dem
            Münchner Rundfunkorchester.
          </p>
          <p>
            2026 sang sie „La Musica" in Monteverdis L'Orfeo bei den Landshuter Hofmusiktagen für
            Alte Musik unter Kristin von der Goltz, mit Christian Gerhaher in der Titelrolle sowie
            die Rolle des „Hasen“ in der Kinderoper „Mondbär“ (Richard Wilds) mit der{' '}
            <strong>Bayerischen Staatsoper</strong>. Auch 2026 nahm sie an der Barock Vokal
            Akademie, Mainz mit Alessandro De Marchi teil.
          </p>
          <p>
            Beim <strong>50. Deutschen Musikwettbewerb</strong> 2026 gewann Henrike ein Stipendium
            und wurde in die Konzertförderung für die Saison 2027/28 aufgenommen. Beim
            Musikwettbewerb „music matters“ gewann sie zusammen mit der Pianistin Utako Endo den 1.
            Preis.
          </p>
          <p>
            Henrike absolvierte ihren Bachelor in London und Padua sowie ihren Master an der
            Theaterakademie August Everding und der HMTM München bei{' '}
            <strong>Christiane Iven</strong>. Dort wirkte sie in „Ariodante“ (Händel), „Die
            Gänsemagd“ (ter Schiphorsts) und „Il Giasone“ (Cavalli) mit. An der HMTM sang sie 2025
            die Gretel in „Hänsel und Gretel“ (Humperdinck). Ihr Studium ergänzt sie durch
            Unterricht bei <strong>Brigitte Fassbaender</strong>.
          </p>
          <p>
            Neben dem klassischen Gesang interessiert sich Henrike für interdisziplinäre
            Aufführungsformate. Beim Wettbewerb für neue Konzertformate XPLORE 2024 wurde ihr
            Konzept „MetrOstinato“ ausgezeichnet.
          </p>
        </div>
        <div>
          <div style={{ position: 'sticky', top: 90 }}>
            <img src="/images/bio.jpg" width="280" />
            <p className="caption">
              Photo by Adrienne Meister. Please do not use this text for concert programs, and{' '}
              <a href="mailto:henrike@legner.com">get in touch</a> for a shorter biography.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
