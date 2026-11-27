import { pageMetadata } from '../metadata';
import Tabs from '../tabs';

export const metadata = pageMetadata('Kalender');

export default function CalendarPage() {
  return (
    <main>
      <h1>Kalender</h1>
      <div className="tabs">
        <a className="active" href="#upcoming">
          Kommend
        </a>
        <a href="#y2026">2026</a>
        <a href="#y2025">2025</a>
        <a href="#y2024">2024</a>
        <a href="#y2023">2023</a>
        <a href="#y2022">2022</a>
        <a href="#older">Älter</a>
      </div>
      <div className="tab active" id="upcoming">
        <div className="event">
          <img src="/images/badsk.jpg" width="80" />
          <h3>Liederabend München</h3>
          <p className="meta">22. November 2026, Bayerische Akademie der Schönen Künste, München</p>
          <p>Lieder von Brahms und Dvořák, kuratiert von KS Brigitte Fassbaender</p>
          <p>
            Henrike Legner (Sopran), Karima El Demerdasch (Mezzo Sopran), Gerold Huber (Klavier)
          </p>
          <p>
            <a href="https://www.badsk.de/veranstaltungen" target="_blank">
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/wurzburg.jpg" width="80" />
          <h3>Festival Lied in Würzburg</h3>
          <p className="meta">17. Februar 2027</p>
          <p>
            <a href="https://www.festival-lied-wuerzburg.de" target="_blank">
              Mehr Informationen
            </a>
          </p>
        </div>
      </div>
      <div className="tab" id="y2026">
        <div className="event">
          <img src="/images/tutzing.jpg" width="80" />
          <h3>Liederabend – Tutzinger Brahmstage</h3>
          <p className="meta">
            18. Oktober 2026, 18:00, Evangelische Akademie Tutzing, 82327 Tutzing
          </p>
          <p>„tutto Brahms“ Volks- und Kunstlieder und Duette</p>
          <p>Henrike Legner (Sopran), Gerrit Illenberger (Bariton), Gerold Huber (Klavier)</p>
          <p>
            <a href="https://www.tutzinger-brahmstage.de/programm/#tag4" target="_blank">
              Mehr Informationen
            </a>{' '}
            •{' '}
            <a
              href="https://events.fairetickets.de/w7h8j/w/wyD3dvld5pvqR5Jz/4981640/"
              target="_blank"
            >
              Tickets
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/mond.jpg" width="80" />
          <h3>Mondbär, Kinderoper von Richard Whilds</h3>
          <p className="meta">1. Oktober 2026, 10:30, Bad Wörishofen</p>
          <p>Mit der Bayerischen Staatsoper, Rolle: Hase</p>
        </div>
        <div className="event">
          <img src="/images/mainz.jpg" width="80" />
          <h3>Giulio Cesare, Georg Friedrich Händel</h3>
          <p className="meta">16. August 2026, 16:00, Großer Saal Bürgerhaus, Kiedrich/Rheingau</p>
          <p>Internationale junge SängerInnen der Barock Vokal Akademie</p>
          <p>Dirigent: Paul Goodwin, Neumeyer Consort</p>
          <p>
            <a href="https://barockvokalakademie.de/akademie/#akademie-2022" target="_blank">
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/mainz.jpg" width="80" />
          <h3>Giulio Cesare Gesprächskonzert, Georg Friedrich Händel</h3>
          <p className="meta">15. August 2026, 17:00, Roter Saal, Hochschule für Musik Mainz</p>
          <p>Internationale junge SängerInnen der Barock Vokal Akademie</p>
          <p>Dirigent: Paul Goodwin, Neumeyer Consort</p>
        </div>
        <div className="event">
          <img src="/images/mainz.jpg" width="80" />
          <h3>In Arcadia Kantaten</h3>
          <p className="meta">9. August 2026, 17:00, Roter Saal, Hochschule für Musik Mainz</p>
          <p>Duette, Ensembles von Giovanni Legrenzi (1626-1690) et al.</p>
          <p>Internationale junge SängerInnen der Barock Vokal Akademie</p>
          <p>Leitung: Alessandro de Marchi, Ensemble Suttonia</p>
        </div>
        <div className="event">
          <img src="/images/mainz.jpg" width="80" />
          <h3>Laudate</h3>
          <p className="meta">1. August 2025, 20:00, St. Bonifaz, Mainz</p>
          <p>
            Geistliche Musik von Johann Georg Zechner (1716-1778) und Gregor Joseph Werner
            (1693-1766)
          </p>
          <p>Internationale junge SängerInnen der Barock Vokal Akademie</p>
          <p>Dirigent: György Vashegyi, Ensemble Suttonia</p>
        </div>
        <div className="event">
          <img src="/images/montecastelli.jpg" width="80" />
          <h3>Tra I Cento Colori Di Una Parola</h3>
          <p className="meta">6. April 2026, 18:00, Montecastelli Pisano, 56041, Pisa, Italien</p>
          <p>Liederabend mit Henrike Legner, Viktoria Matt und Utako Endo</p>
        </div>
        <div className="event">
          <img src="/images/landshut.jpg" width="80" />
          <h3>Landshuter Hofmusiktage für Alte Musik: L’Orfeo (Monteverdi)</h3>
          <p className="meta">17. Juli 2026, Großer Konzertsaal HMTM</p>
          <p className="meta">19. Juli 2026, 18 Uhr, Prunksaal, Landshut Rathaus</p>
          <p>La Musica: Henrike Legner</p>
          <p>Orfeo: Christian Gerhaher</p>
          <p>Musikalische Leitung: Kristin von der Goltz</p>
          <p>
            <a
              href="https://okticket.de/tickets-l-orfeo-oper-von-claudio-monteverdi-landshut-rathaus-prunksaal-2026-07-19-e55744"
              target="_blank"
            >
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Preiskonzert des Wettbewerbs »music matters«</h3>
          <p className="meta">9. Juli 2026, 19:00 Uhr, Großer Konzertsaal HMTM</p>
          <p>
            <a
              href="https://hmtm.de/veranstaltungen/preiskonzert-des-wettbewerbs-music-matters-2/"
              target="_blank"
            >
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Ein Garten Eden inmitten der Hölle – Music Matters Wettbewerb</h3>
          <p className="meta">23. April 2026, 09:00, Großer Konzertsaal HMTM</p>
          <p>
            Ein Programm inspiriert von der Pianistin und Holocaust Überlebenden Alice Herz-Sommer.{' '}
            <a
              href="https://hmtm.de/veranstaltungen/musikwettbewerb-music-matters/"
              target="_blank"
            >
              Mehr Informationen
            </a>
          </p>
        </div>
      </div>
      <div className="tab" id="y2025">
        <div className="event">
          <img src="/images/gasteig1.jpg" width="80" />
          <h3>Matthäuspassion</h3>
          <p className="meta">16. November 2025, 19:00, Isarphilarmonie, München</p>
          <p>
            <a
              href="https://www.muenchenticket.de/event/johann-sebastian-bach-matthaeus-passion-32528/"
              target="_blank"
            >
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/traunstein.jpg" width="80" />
          <h3>Brahms Requiem, Sopran Solo</h3>
          <p className="meta">8. November 2025, 19:00, Auferstehungskirche, Traunstein</p>
        </div>
        <div className="event">
          <img src="/images/bergson.jpg" width="80" />
          <h3>Mozart Requiem, Sopran Solo</h3>
          <p className="meta">1.November 2025, 19:00 • 2.November 2025, 16:00 und 19:00</p>
          <p className="meta">Bergson Kunstkraftwerk</p>
          <p>Mit Bergson Phil’ und Bergson Voices</p>
          <p>
            <a href="https://bergson.com/event/mozart-requiem" target="_blank">
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/cd.jpg" width="80" />
          <h3>CD Release Konzert – Von der Liebe Zaubermacht</h3>
          <p className="meta">21. Oktober 2025, 19:30, Allerheiligen Hofkirche München</p>
          <p>
            Henrike Legner, Sopran • Gerold Huber, Klavier
            <br />
            <a
              href="https://www.muenchenticket.de/event/liederabend-von-der-liebe-zaubermacht-lieder-von-mendelsohn-britten-previn-und-poulenc-34512/?srsltid=AfmBOoqCAPhl3ENhYVhU0hZLhXBJD_IpGyPWQ5X7csRCwhaFE6hobRJd"
              target="_blank"
            >
              Tickets
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/elmau.jpg" width="80" />
          <h3>Lied Festival Christian Gerhaher, Schloss Elmau</h3>
          <p className="meta">7. Oktober 2025, 11:00, Schloss Elmau</p>
          <p>
            Lied matinee with young singers: Henrike Legner (soprano), Jakob Ewert (baritone), James
            Cheung (piano).{' '}
            <a href="https://reservations.schloss-elmau.de/ShowCalendarEvents.aspx" target="_blank">
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/oberalteich.jpg" width="80" />
          <h3>
            3. Konzert in der Reihe “Neue Töne”
            <br />
            und 6. Abonnementkonzert
          </h3>
          <p className="meta">29. Juni 2025, 19:30, Kulturforum Oberalteich</p>
          <p>Lieder und Instrumentalmusik der amerikanischen Moderne</p>
          <p>
            Henrike Legner, Sopran
            <br />
            Svetosar Anatchkov, Violine
            <br />
            Fritz Menzl , Viola
            <br />
            Manfred Pferinger, Violoncello
            <br />
            Utako Endo, Klavier
            <br />
            Gerold Huber, Moderation und Klavier
          </p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Himmelfahrt! Chorkonzert</h3>
          <p className="meta">30. Mai 2025, 19:30, St. Anna im Lehel, München</p>
          <p>
            Studierende der Gesangsklassen mit dem Hochschulchor und Kirchenmusik-Chor des Instituts
            für Historische Aufführungspraxis
          </p>
          <p>
            <a href="https://hmtm.de/veranstaltungen/himmelfahrt/" target="_blank">
              Mehr Informationen
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/isartal.jpg" width="80" />
          <h3>Konzert des Philharmonischen Orchesters Isartal</h3>
          <p className="meta">5. April 2025, 19:30, Loisachhalle, 82515 Wolfratshausen</p>
          <p>Mit Sopranistinnen Henrike Legner und Viktoria Matt, Dirigent Henri Bonamy</p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Liederabend mit Werken von Purcell, Schubert und Mendelssohn</h3>
          <p className="meta">1. April 2025, Bob Boa’s House, London</p>
          <p className="meta">3. April 2025, LSE, London</p>
          <p>Mit Pianist James Cheung</p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Neujahrskonzert des HSO München</h3>
          <p className="meta">
            17. und 19. Januar 2025, 19:00 Uhr
            <br />
            Großer Konzertsaal, Hochschule für Musik und Theater, München
          </p>
          <p>
            Gretel in Hänsel und Gretel (Engelbert Humperdinck)
            <br />
            Dirigent Marcus Bosch mit dem HSO München
            <br />
            <a href="https://hmtm.de/veranstaltungen/neujahrskonzert-des-hso-muenchen-i/">
              Mehr Informationen…
            </a>
          </p>
        </div>
      </div>
      <div className="tab" id="y2024">
        <div className="event">
          <img src="/images/deisenhofen.jpg" width="80" />
          <h3>Weihnachtsoratorium (Camille Saint-Saëns)</h3>
          <p className="meta">15. Dezember 2024, 17:00, St. Bartholomäus, Deisenhofen</p>
          <p>Sopran Solo, mit dem Kammerchor und Kammerorchester Oberhaching</p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Liederabend mit Werken von Mozart, Bolcom und Poulenc</h3>
          <p className="meta">11. Dezember 2024, 19:00, Galerie Sundheimer, Odeonsplatz, München</p>
          <p>Mit Mezzosopranistin Catalina Geyer und Pianistin Utako Endo</p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Nelsonmesse (Joseph Haydn) und Magnificat (John Rutter)</h3>
          <p className="meta">
            16. November 2024, 19:00 Uhr, St. Michael, Ottobrunn
            <br />
            17. November 2024, 17:00 Uhr, St. Pius, Pöcking
          </p>
          <p>
            Sopran Solo, mit ars musica Chor Ottobrunn, Chorgemeinschaft Pöcking, Kammerorchester
            Stringendo
          </p>
        </div>
        <div className="event">
          <img src="/images/dingolfing.jpg" width="80" />
          <h3>CD Aufnahme mit Liedern von Mendelssohn</h3>
          <p className="meta">28. und 29. Oktober 2024</p>
          <p>Mit Pianist Gerold Huber</p>
        </div>
        <div className="event">
          <img src="/images/montecastelli.jpg" width="80" />
          <h3>Bunter Konzertabend, Il Poggio Montecastelli</h3>
          <p className="meta">22. September 2024, 19:00</p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>
            Abschlusskonzert Master Musiktheater/Operngesang:
            <br />
            (Not) Getting Married Today
          </h3>
          <p className="meta">
            12. Juli 2024, 19:00 Uhr, Gartensaal, Prinzregententheater, München
          </p>
          <p>
            Mit Pianist Nathan Harris. <a href="/projects#abschluss">Mehr Informationen…</a>
          </p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Odeon Konzert: Classic meets Jazz</h3>
          <p className="meta">30. Juni 2024, 11:00 Uhr, Allerheiligen-Hofkirche München</p>
          <p>
            Lieder von Paul Ben-Haim und Felix Mendelssohn mit dem Pianisten Gerold Huber.{' '}
            <a
              href="https://hmtm.de/veranstaltungen/odeon-konzert-classic-meets-jazz/"
              target="_blank"
            >
              Mehr Informationen…
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/xplore.jpg" width="80" />
          <h3>XPLORE Finale</h3>
          <p className="meta">17. Mai 2024, 19:00, Reaktorhalle München</p>
          <p>
            Wettbewerb für neue Konzertformate. Das Konzertkonzept „MetrOstinato“ wurde als einer
            von drei Preisträgern für das Finale ausgewählt.{' '}
            <a href="/projects#metrostinato">Mehr Informationen…</a>
          </p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Liedforum</h3>
          <p className="meta">28. April 2024, Großer Saal Arcisstrasse HMTM</p>
          <p>Komposition von Gerold Huber</p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Barocktage, Institutes historische Aufführungspraxis, HMTM</h3>
          <p className="meta">26. April 2024, 19:00, Großer Saal Arcisstrasse HMTM</p>
          <p>Kantate von Agostino Steffani</p>
        </div>
        <div className="event">
          <img src="/images/dingolfing.jpg" width="80" />
          <h3>Liederabend mit Gerold Huber</h3>
          <p className="meta">22. März 2024, Dingolfing</p>
          <p>Mit Werken von Schubert, Mendelssohn und Strauss</p>
        </div>
      </div>
      <div className="tab" id="y2023">
        <div className="event">
          <img src="/images/strauss.jpg" width="80" />
          <h3>Liederabend des Förderkreises Richard-Strauss-Festspiele</h3>
          <p className="meta">
            Freitag, 10. November 2023, 19:00 Uhr
            <br />
            Richard-Strauss-Institut, Konzertsaal, Garmisch-Partenkirchen
          </p>
          <p>Gerold Huber (Klavier), Henrike Legner (Sopran), Jonas Müller (Bariton)</p>
          <p>Gilm-Lieder op. 10 (R. Strauss) und Werke von Zeitgenossen von R. Strauss</p>
          <p>
            <a
              href="https://www.richard-strauss-institut.de/de/veranstaltungen/detail/1014"
              target="_blank"
            >
              Mehr Informationen…
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/prinzregent.jpg" width="80" />
          <h3>Achill unter den Mädchen: NEREA (Wolfgang Andreas Schultz)</h3>
          <p className="meta">
            17/3 (7.30pm), 18/3 (6pm), 21/3 (7.30pm), 23/3 (11am), 25/3 (7.30pm)
            <br />
            Prinzregententheater, München
          </p>
          <p>Mit dem Münchner Rundfunkorchester</p>
          <p>Dirigent und Musikalische Leitung: Olivier Tardy</p>
          <p>Regie und Inszenierung: Franziska Severin</p>
          <p>Bühne und Kostüm: Jürgen Franz Körner</p>
        </div>
        <div className="event">
          <img src="/images/theaterakademie.jpg" width="80" />
          <h3>ArienZeigen</h3>
          <p className="meta">
            4 February 2023, 3pm
            <br />
            Gartensaal Prinzregententheater
          </p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>GesangsART</h3>
          <p className="meta">
            23–26 January 2023, 7pm
            <br />
            Großer Konzertsaal, Hochschule für Musik und Theater, München
          </p>
        </div>
      </div>
      <div className="tab" id="y2022">
        <div className="event">
          <img src="/images/nkm.jpg" width="80" />
          <h3>Exsultate Jubilate (Mozart)</h3>
          <p className="meta">11 December 2022, Moers</p>
          <p>Mit dem Niederrheinischen Kammerorchester</p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Konzert der Gesangsklasse von Christiane Iven</h3>
          <p className="meta">
            1 December 2022, 6pm
            <br />
            Kleiner Konzertsaal, Hochschule für Musik und Theater, München
          </p>
          <p>
            Viktoria Matt (Sopran), Verena Kronbichler (Mezzosopran), Maria van Hoof (Sopran), Laura
            Hemingway (Sopran), Henrike Legner (Sopran), Elmar Hauser (Countertenor), Heidi
            Baumgartner (Sopran), Laura Mayer (Mezzosopran), Julia Duscher (Sopran), Katja Maderer
            (Sopran), Elisabeth Freyhoff (Sopran)
          </p>
        </div>
        <div className="event">
          <img src="/images/giasone.jpg" width="80" />
          <h3>Il Giasone: SOLE/ALINDE (Francesco Cavalli)</h3>
          <p className="meta">24 – 30 October 2022, Reaktorhalle, München</p>
          <p>Regie: Manuel Schmitt</p>
        </div>
        <div className="event">
          <img src="/images/montecastelli.jpg" width="80" />
          <h3>Serata di Canto: Ophélie Mad Scene (Thomas)</h3>
          <p className="meta">11 September 2022, Il poggio Montecastelli, Italy</p>
          <p>Leitung: Christiane Iven</p>
        </div>
        <div className="event">
          <img src="/images/gansemagd.jpg" width="80" />
          <h3>Die Gänsemagd: KAMMERJUNGFRAU (Iris ter Schiphorst)</h3>
          <p className="meta">16 - 21 July 2022, Theaterakademie August Everding, München</p>
          <p>Regie: Neil Barry Moss</p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Liederabend</h3>
          <p className="meta">31 May 2022, München</p>
          <p>Leitung: Gerold Huber</p>
          <p>Lieder von Richard Schumann, Mahler und Grieg</p>
        </div>
        <div className="event">
          <img src="/images/ariodante.jpg" width="80" />
          <h3>Ariodante: GINEVRA (Händel)</h3>
          <p className="meta">
            21 – 23 April 2022
            <br />
            Theaterakademie August Everding, München
          </p>
        </div>
      </div>
      <div className="tab" id="older">
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Gottesdienst Gesang &amp; Harfe (Mozart und Schubert)</h3>
          <p className="meta">21 November 2021, 9:30am, Kreuzkirche Schwabing, München</p>
          <p>Henrike Legner (Sopran) and Melis Çom (Harfe)</p>
          <p>
            Schubert: Nachtstück, Meeres Stille, Ave Maria (Ellen’s Gesang)
            <br />
            Mozart: Abendempfindung
          </p>
        </div>
        <div className="event">
          <img src="/images/hmt.jpg" width="80" />
          <h3>Konzert der Gesangsklasse von Christiane Iven und Sabine Lahm</h3>
          <p className="meta">
            24 November 2021, 6pm
            <br />
            Kleiner Konzertsaal, Hochschule für Musik und Theater, München
          </p>
          <p>
            Viktoria Matt (Sopran), Verena Kronbichler (Mezzosopran), Maria van Hoof (Sopran), Laura
            Hemingway (Sopran), Henrike Legner (Sopran), Elmar Hauser (Countertenor), Heidi
            Baumgartner (Sopran), Laura Mayer (Mezzosopran), Julia Duscher (Sopran), Katja Maderer
            (Sopran), Elisabeth Freyhoff (Sopran)
          </p>
        </div>
        <div className="event">
          <img src="/images/prinzregent.jpg" width="80" />
          <h3>Wiener Operettensoirée: Spiel ein Lied, das weint und lacht…</h3>
          <p className="meta">3 – 9 November 2021, Gartensaal Prinzregententheater, München</p>
          <p>Theaterakademie August Everding</p>
          <p>Szenische Einrichtung: Balázs Kovalik</p>
          <p>Choreographie: Ramses Sigl</p>
          <p>
            <a href="https://www.theaterakademie.de/theater-erleben/stueckinfo/spiel-ein-lied-das-weint-und-lacht">
              More Details
            </a>
          </p>
        </div>
        <div className="event">
          <img src="/images/henrike.jpg" width="80" />
          <h3>Missa Brevis in D Major (Mozart)</h3>
          <p className="meta">4 April 2021, Propsteikirche St. Peter, Recklinghausen</p>
          <p>With musicians from the WDR Funkhausorchester</p>
        </div>
        <div className="event">
          <img src="/images/festival.jpg" width="80" />
          <h3>Festival Internazionale Bartolomeo Cristofori</h3>
          <p className="meta">12 September 2020, Palazzo Zuckermann, Padova</p>
          <p>Lieder Recital Beethoven and more</p>
        </div>
        <div className="event">
          <img src="/images/brussels.jpg" width="80" />
          <h3>Udo Reinemann International Masterclass</h3>
          <p className="meta">30 November – 3 December 2019, La Monnaie, Brussels</p>
          <p>With Valérie Guillorit and Malcolm Martineau</p>
          <p>Repertoire: Debussy and Poulenc</p>
        </div>
        <div className="event">
          <img src="/images/brussels.jpg" width="80" />
          <h3>Udo Reinemann International Masterclass</h3>
          <p className="meta">7 – 10 November 2019, La Monnaie, Brussels</p>
          <p>With Christianne Stotijn and Urszula Kryger</p>
          <p>Repertoire: Moniuszko and Szymanowski</p>
        </div>
        <div className="event">
          <img src="/images/eppan2.jpg" width="80" />
          <h3>Eppaner Liedsommer</h3>
          <p className="meta">16 – 22 September 2019</p>
          <p>Meisterkurs with KS Brigitte Fassbaender</p>
        </div>
        <div className="event">
          <img src="/images/schubertiade.jpg" width="80" />
          <h3>Schubertiade Schwarzenberg</h3>
          <p className="meta">26 – 30 August 2019</p>
          <p>Meisterkurs with Edith Mathis</p>
        </div>
        <div className="event">
          <img src="/images/padova.jpg" width="80" />
          <h3>Graduation Recital</h3>
          <p className="meta">
            2 July 2019
            <br />
            Auditorium, Conservatorio Pollini, Padova
          </p>
        </div>
        <div className="event">
          <img src="/images/padova.jpg" width="80" />
          <h3>Concerto di Primavera</h3>
          <p className="meta">7 April 2019, Chiesa di Santa Caterina, Padova</p>
          <p>Selection of arias and Lieder, piano 4 hands</p>
          <p>With Sofia Andreoli (Piano)</p>
        </div>
        <div className="event">
          <img src="/images/ettal.jpg" width="80" />
          <h3>Sommerakademie Klangakzente Kloster Ettal</h3>
          <p className="meta">26 August – 1 September 2018</p>
          <p>Meisterkurs mit KS Prof. Christiane Iven</p>
        </div>
        <div className="event">
          <img src="/images/belcanto.jpg" width="80" />
          <h3>Scuola di Belcanto</h3>
          <p className="meta">5–25 August 2018, Urbania</p>
          <p>
            With Matthew Rose, Joan Patenaude-Yarnell, David Syrus, Louisa Muller, Eric Mealer and
            Giulio Zappa
          </p>
        </div>
        <div className="event">
          <img src="/images/eppan.jpg" width="80" />
          <h3>Eppaner Lied Sommer</h3>
          <p className="meta">25 June – 2 July 2018, St. Michael, Eppan</p>
          <p>Meisterkurs Oper &amp; Lied with KS Angelika Kirchschlager</p>
        </div>
        <div className="event">
          <img src="/images/orpheus.jpg" width="80" />
          <h3>Orfeo e Euridice: CHORUS QUARTET (Gluck)</h3>
          <p className="meta">1 March – 8 March 2018, Firenze, Reschio, Monaco, Milan</p>
          <p>New Generation Festival</p>
          <p>Director: Edoardo Zucchetti</p>
          <p>Conductor: Maximilian Fane</p>
        </div>
        <div className="event">
          <img src="/images/telemann.jpg" width="80" />
          <h3>Concerto Orchestra Camerata Accademica</h3>
          <p className="meta">12 Decemer 2017, Chiesa dei Servi, Padova</p>
          <p>
            Christmas Oratorio (Bach)
            <br />
            Magnificat (Telemann)
            <br /> Mottetto a tre voci, sue violini (H. Schutz)
            <br />
            Cantana BWV 35 and 191 (Bach)
          </p>
          <p>
            Paolo Faldi (Conductor), Henrike Legner (Soprano), Virginia Aghito (Contralto), Peter
            Gus (Tenor), Alberto Spadarotto and Nicola Rampazzo (Bass)
          </p>
        </div>
        <div className="event">
          <img src="/images/henrike-old.jpg" width="80" />
          <h3>Choral Works by Praetorius</h3>
          <p className="meta">15 October 2017</p>
          <p>
            Bach Ensemble Niederrhein
            <br />
            Conductor: Uwe Schulz
          </p>
        </div>
        {false && (
          <>
            <div className="event">
              <img src="/images/trinity.jpg" width="80" />
              <h3>Day in the Life of Trinity Laban</h3>
              <p className="meta">15 September 2017</p>
              <p>
                Scene from Le Nozze di Figaro (SUSANNA)
                <br />
                Director: Jennifer Hamilton
              </p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/novafeltria.jpg" width="80" />
              <h3>La Lingua del Canto, Novafeltria</h3>
              <p className="meta">23–30 August 2017</p>
              <p>With Maestro Ubaldo Fabbri and Linda Hirst</p>
            </div>
          </>
        )}
        <div className="event">
          <img src="/images/belcanto.jpg" width="80" />
          <h3>Scuola di Belcanto</h3>
          <p className="meta">15–29 July 2017, Urbania</p>
          <p>
            With Matthew Rose, Joan Patenaude-Yarnell, David Syrus, Louisa Muller, Eric Mealer and
            Dario Maughelli
          </p>
        </div>
        <div className="event">
          <img src="/images/poppea.jpg" width="80" />
          <h3>L’Incoronazione di Poppea: DRUSILLA (Monteverdi)</h3>
          <p className="meta">5, 6, 7 and 8 July 2017, Blackheath Halls</p>
          <p>
            Trinity Laban Opera
            <br />
            Conductor: Nicholas Kraemer
            <br />
            Director: Harry Fehr
          </p>
        </div>
        <div className="event">
          <img src="/images/eye.jpg" width="80" />
          <h3>Burgate Singers Spring Concert</h3>
          <p className="meta">13 May 2017, 7.30pm, Eye Town Hall</p>
          <p>Nelson Mass (Josef Haydn)</p>
          <p>Stabat Mater (Karol Szymanowski)</p>
          <p>
            Alain Judd (Conductor), Henrike Legner (Soprano), Joanna Gable (Mezzo), Benjie del
            Rosario (Tenor), Alistair Bamford (Bass), Burgate Singers and Sinfonia
          </p>
        </div>
        <div className="event">
          <img src="/images/shrewsbury.jpg" width="80" />
          <h3>St John Passion: SOLO SOPRANO (Bach)</h3>
          <p className="meta">22 April 2017, Shrewsbury Abbey</p>
          <p>Conductor: John Moore</p>
          <p>Shrewsbury School Community Choir</p>
        </div>
        <div className="event">
          <img src="/images/eye.jpg" width="80" />
          <h3>Burgate Singers Christmas Concert</h3>
          <p className="meta">3 December 2016, Eye Town Hall</p>
          <p>Gloria (Poulenc)</p>
          <p>Exsultate jubilate (Mozart)</p>
          <p>Vesperae solennes (Mozart)</p>
          <p>Conductor: Alain Judd</p>
          <p>Solo Soprano: Henrike Legner</p>
          <p>Burgate Singers and Sinfonia</p>
        </div>
        <div className="event">
          <img src="/images/henrike-old.jpg" width="80" />
          <h3>Kathleen Ferrier Bursary for Young Singers – Finalist</h3>
          <p className="meta">30 October 2016, Blackburn</p>
          <p>Accompanist: Ashley Beauchamp</p>
        </div>
        <div className="event">
          <img src="/images/trinity.jpg" width="80" />
          <h3>Lunchtime Recital</h3>
          <p className="meta">16 Ocotber 2016, Old Royal Naval Chapel, London</p>
          <p>Selection of arias and solo piano</p>
        </div>
        <div className="event">
          <img src="/images/henrike-old.jpg" width="80" />
          <h3>Carmina Burana (Orff)</h3>
          <p className="meta">8 October 2016, Eltham Park Methodist Church</p>
          <p>Eltham Choral Society</p>
          <p>Conductor: Max Barley</p>
        </div>
        <div className="event">
          <img src="/images/henrike-old.jpg" width="80" />
          <h3>Summer Concert</h3>
          <p className="meta">26 and 27 August, Schloss Friedrichshafen, Germany</p>
          <p>
            Concerto for two violins (Bach)
            <br />
            Nulla in mundo pax sincera (Vivaldi)
          </p>
          <p>
            Henrike Legner (Soprano and piano/harpsichord), Amelie von Württemberg (Violin), Laura
            Hampe, (Violin)
          </p>
        </div>
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>MusicFest Aberystwyth Summer School</h3>
              <p className="meta">Summer 2016</p>
              <p>
                One week summer course with tutors including Ron Morris, Gordon Stewart, Liza Hobbs,
                Veronica Veysey Campbell
              </p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Masterclass with Ron Morris</h3>
              <p className="meta">March 2016, Trinity Laban Conservatoire of Music and Dance</p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/trinity.jpg" width="80" />
              <h3>Lunchtime Recital</h3>
              <p className="meta">7 February 2016, Old Royal Naval College Chapel, London</p>
              <p>Selection of arias and duets with harp and piano as well as solo piano</p>
              <p>Harp: Bethan Pezzarini</p>
              <p>Soprano and Piano: Henrike Legner</p>
              <p>Accompanist: Max Barley</p>
            </div>
          </>
        )}
        <div className="event">
          <img src="/images/trinity.jpg" width="80" />
          <h3>British Composer Awards</h3>
          <p className="meta">9 December 2015, British Film Institute, Southbank, London</p>
          <p>A Bird is Singing (Judith Bingham)</p>
          <p>Trinity Laban Chamber Choir</p>
          <p>Solo Soprano: Henrike Legner</p>
          <p>Conductor: Stephen Jackson</p>
        </div>
        <div className="event">
          <img src="/images/henrike-old.jpg" width="80" />
          <h3>Dartington International Summer School</h3>
          <p className="meta">Summer 2015</p>
          <p>Selected for the vocal masterclass with Emma Kirkby (week 2)</p>
        </div>
        <div className="event">
          <img src="/images/henrike-old.jpg" width="80" />
          <h3>Le Nozze di Figaro: SUSANNA (Mozart)</h3>
          <p className="meta">2 and 3 May 2015, Shrewsbury School</p>
          <p>With the Shrewsbury School ensemble</p>
        </div>
        <div className="event">
          <img src="/images/wigmore.jpg" width="80" />
          <h3>Jauchzet Gott in allen Landen: SOLO SOPRANO (Bach)</h3>
          <p className="meta">26 February 2015, Wigmore Hall</p>
          <p>Shrewsbury School String Orchestra</p>
        </div>
        <div className="event">
          <img src="/images/shrewsbury.jpg" width="80" />
          <h3>Messiah: SOLO SOPRANO (Handel)</h3>
          <p className="meta">23 December 2014, Shrewsbury Abbey</p>
          <p>Shrewsbury Charity Concert Orchestra and Community Choir</p>
          <p>Conductor: John Moore</p>
          <p>Soprano: Henrike Legner</p>
          <p>Mezzo: Alison Hudson</p>
          <p>Tenor: Jamie MacDougall</p>
          <p>Bass: Alexander Ashworth</p>
        </div>
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Missa Longa: SOLO SOPRANO (Mozart)</h3>
              <p className="meta">November 2014, Shrewsbury School</p>
              <p>Shrewsbury School Community Choir and Shrewsbury School Orchestra</p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>The Salomon Quartet</h3>
              <p className="meta">5 October 2014, Maidment Auditorium, Shrewsbury School</p>
              <p>
                Up in the morning early, Scottish Airs
                <br />
                My mother bids me bind my hair, VI Original Canzonettas
              </p>
              <p>Salomon String Quartet</p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Vesperae Solennes: SOLO SOPRANO (Mozart)</h3>
              <p className="meta">November 2013, Alington Hall, Shrewsbury School</p>
              <p>Shrewsbury School Community Choir and Shrewsbury School Orchestra</p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Soprano Arias from Messiah (Handel)</h3>
              <p className="meta">December 2011, Moers, Germany</p>
              <p>
                Roland Stuers, <em>Conductor</em>
                <br />
                Niederrheinisches Chamber Orchestra
              </p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Bastien und Bastienne: BASTIENNE (Mozart)</h3>
              <p className="meta">2011 – 2012, Meerbusch, Germany</p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Dido und Aeneas: SAILOR (Purcell)</h3>
              <p className="meta">2011, Krefeld, Germany</p>
              <p>
                Bach Ensemble Niederrhein
                <br />
                Uwe Schulze, <em>Conductor</em>
              </p>
            </div>
          </>
        )}
        {false && (
          <>
            <div className="event">
              <img src="/images/henrike-old.jpg" width="80" />
              <h3>Cinderella: CINDERELLA (Peter Maxwell Davies)</h3>
              <p className="meta">2011, Deutsche Oper am Rhein, Düsseldorf</p>
              <p>With the children’s choir of the Deutsche Oper am Rhein</p>
            </div>
          </>
        )}
      </div>
      <Tabs />
    </main>
  );
}
