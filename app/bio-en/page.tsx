import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('Biography');

export default function BioEnPage() {
  return (
    <main className="wide">
      <h1>Biography</h1>
      <a className="flag" href="/bio" title="German Version">
        <img src="/images/de.png" alt="" width="36" height="36" />
      </a>
      <div className="row right">
        <div className="grow bio" style={{ lineHeight: '1.6' }}>
          <p>
            Soprano Henrike Legner has been hailed by the Süddeutsche Zeitung as{' '}
            <strong>“revelation for the Baroque repertoire.”</strong> This reflects her particular
            interest in the concert repertoire, which spans major oratorios, cantatas and masses (by
            Bach, Handel, Haydn and Mozart) as well as the classical art song.
          </p>
          <p>
            The young singer enjoys a close collaboration with pianist <strong>Gerold Huber</strong>
            . Together they have given numerous song recitals, including at the Richard Strauss
            Institute in Garmisch-Partenkirchen and in the Allerheiligen-Hofkirche (All Saints'
            Court Church) in Munich. In October 2025 they released a CD of songs by Felix
            Mendelssohn, some of them little known, on <strong>GENUIN classics</strong>, which was
            nominated for the{' '}
            <strong>German Record Critics' Award (Preis der Deutschen Schallplattenkritik)</strong>.
            She has also given recitals with pianist James Cheung, including in London and at Elmau.
          </p>
          <p>
            As a soloist, she has performed with ensembles including members of the WDR
            Funkhausorchester and the Munich Radio Orchestra.
          </p>
          <p>
            In 2026 she sang La Musica in Monteverdi's L'Orfeo at the Landshut Hofmusiktage early
            music festival under Kristin von der Goltz, with Christian Gerhaher in the title role.
            That year she also sang the Hare in Richard Wilds' children's opera Mondbär (Moon Bear)
            with the <strong>Bavarian State Opera</strong>, and took part in the Baroque Vocal
            Academy in Mainz with Alessandro De Marchi.
          </p>
          <p>
            At the <strong>50th German Music Competition (Deutscher Musikwettbewerb)</strong> in
            2026, Henrike won a scholarship and was selected for its concert promotion programme for
            the 2027/28 season. Together with pianist Utako Endo, she won 1st Prize at the "music
            matters" competition.
          </p>
          <p>
            Henrike completed her bachelor's degree in London and Padua, and her master's degree at
            the Bavarian Theatre Academy August Everding and the University of Music and Performing
            Arts Munich (HMTM) with <strong>Christiane Iven</strong>. While there, she appeared in
            Handel's Ariodante, ter Schiphorst's Die Gänsemagd (The Goose Girl) and Cavalli's Il
            Giasone. In 2025 she sang Gretel in Humperdinck's Hänsel und Gretel at the HMTM. She
            also studies with <strong>Brigitte Fassbaender</strong>.
          </p>
          <p>
            Alongside classical singing, Henrike is interested in interdisciplinary performance
            formats. Her concept "MetrOstinato" won an award at XPLORE 2024, a competition for new
            concert formats.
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
