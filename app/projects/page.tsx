import { pageMetadata } from '../metadata';
import Tabs from '../tabs';

export const metadata = pageMetadata('Projekte');

export default function ProjectsPage() {
  return (
    <main>
      <h1>Projekte</h1>
      <div className="tabs">
        <a className="active" href="#metrostinato">
          MetrOstinato
        </a>
        <a href="#abschluss">(NOT) Getting Married Today</a>
      </div>
      <div className="tab active" id="metrostinato">
        <a className="flag" href="/metrostinato-en" title="English Version">
          <img src="/images/gb.png" alt="" width="36" height="36" />
        </a>
        <p>
          <strong>MetrOstinato</strong>, ein Project von Henrike Legner und{' '}
          <a href="https://opheliaflassig.de/metrostinato/">Ophelia Flassig</a>, verbindet als
          mobiles Format ästhetische Momente an Spielorten des Alltags mit einer szenischen
          Aufführung an einem etablierten Kulturort.
        </p>
        <p>
          Es ist ein Finalist im von der HMTM ausgeschriebenen <strong>XPLORE Wettbewerb</strong>{' '}
          für neue Konzertformate. Die ausgewählten Studierenden erhielten ein Produktionsbudget in
          Höhe von 3000 Euro, um damit ihr Projekt im Rahmen eines öffentlichen Finales am 17. Mai
          2024 umzusetzen.
        </p>
        <p>
          <img src="/images/metro-1.jpg" width="600" height="320" style={{ margin: '0 auto' }} />
        </p>
        <p>
          Im ersten Teil werden am <strong>07. April</strong> barocke Instrumente und alte Musik aus
          ihrem üblichen Konzertkontext herausgelöst und für die Stadtbevölkerung erfahrbar gemacht.
          An den U-Bahnhöfen der U3 zwischen Fürstenried West und der Brudermühlstraße wird simultan
          eine historische Chaconne von Henry Purcell, The Fairy-Queen (1692), aufgeführt und durch
          das Vorbeifahren als Musikalische Safari erlebbar zusammengesetzt.
        </p>
        <p>
          Im zweiten Teil wird am <strong>17. Mai</strong> die Klangwelt der U-Bahn (<em>Metro</em>)
          in Ton und Bild zurückgespiegelt und im Konzertraum der Reaktorhalle (Luisenstraße 37a
          80333 München) in einen musikalischen Dialog gesetzt, der Vergangenheit und Gegenwart
          verbindet.
        </p>
        <div className="row">
          <div className="grow">
            <div className="video-container">
              <iframe
                src="https://www.youtube.com/embed/gAWHZtsGXoU"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="grow">
            <img src="/images/metro-2.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-3.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-4.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-5.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-6.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-7.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-8.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-9.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-10.jpg" />
          </div>
          <div className="grow">
            <img src="/images/metro-11.jpg" />
          </div>
        </div>
        <p>
          <br />
          <em>Fotos von Jakob Schad</em>
        </p>
        {false && (
          <>
            <iframe
              src="https://hmtm.de/xplore-wettbewerb-finalistinnen-stehen-fest/embed/#?secret=fSPYzMXdld#?secret=hDU9DHSbMw"
              sandbox="allow-scripts"
              width="600"
              height="795"
              frameBorder="0"
              style={{ display: 'block', margin: '0 auto', maxWidth: '100%', borderRadius: 6 }}
            />
          </>
        )}
      </div>
      <div className="tab" id="abschluss">
        <p>
          <img src="/images/abschluss.jpg" width="500" height="545" style={{ margin: '0 auto' }} />
        </p>
        <h4>
          Abschlusskonzert des Master Operngesang der Theaterakademie August Everding
          <br />
          12. Juli 2024, 19:00 Uhr, Prinzregententheater, München
        </h4>
        <p>
          <strong>R.S.V.P.? … Definitely not coming</strong>
          <br />
          <em>#Runawaybride</em>
          <br />
          Getting Married Today
          <br />
          Arie der Amy aus „Company“, Stephen Sondheim
        </p>
        <p>
          <strong>
            Sometimes, all it takes is one look to fall in love (or make a fool of yourself)
          </strong>
          <br />
          <em>#FlirtAndFail</em>
          <br />
          Aux langeurs d’Apollon
          <br />
          Arie der La Folie aus „Platée“, Jean-Philippe Rameau
        </p>
        <p>
          <strong>Wait, awake already? We were just getting to the good part!</strong>
          <br />
          <em>#PlayingWithFire</em>
          <br />
          Oh sleep why dost thou leave me
          <br />
          Arie der Semele aus „Semele“, G.F. Handel
        </p>
        <p>
          <strong>Love is like a game of chess. Except the queen has all the power</strong>
          <br />
          <em>#WhoRunTheWorld</em>
          <br />
          Da tempeste il legno infranto
          <br />
          Arie der Cleopatra aus „Giulio Cesare“, G.F. Handel
        </p>
        <p>
          <strong>Flirting Workshop for beginners</strong>
          <br />
          <em>#FlirtLikeAPro101</em>
          <br />
          Kommt ein schlanker Bursch gegangen
          <br />
          Arie des Ännchen aus „Der Freischütz“, C. M. von Weber
        </p>
        <p>
          <strong>
            As Eleanor Roosevelt once said: A woman is like a tea bag – you never know how strong
            she is until she gets in hot water
          </strong>
          <br />
          <em>#Unstoppable</em>
          <br />
          Scoglio d’immota fronte
          <br />
          Arie der Berenice aus „Scipione“, G.F. Handel
        </p>
        <p>
          <strong>As Oscar Wilde once said: I can resist everything except</strong>
          <br />
          <em>#Temptation</em>
          <br />
          Là ci darem la mano
          <br />
          Duett der Zerlina und des Don Giovanni aus „Don Giovanni“, W.A. Mozart
        </p>
        <p>
          <strong>Enough quotes. Meeting many men instead</strong>
          <br />
          <em>#RegretRoundabout</em>
          <br />
          Toothbrush Time, William Bolcom
          <br />
        </p>
        <p>
          <strong>
            The art of dealing with men, not because we want to, but because we have to
          </strong>
          <br />
          <em>#ReluctantRomanceExpert</em>
          <br />
          Una donna a quindici anni
          <br />
          Arie der Despina aus „Così fan tutte“, W.A. Mozart
        </p>
        <p>
          <strong>Men play games, but women wrote the rulebook</strong>
          <br />
          <em>#ThoughtItWasThatEasy?</em>
          <br />
          Ständchen - Richard Strauss
          <br />
          Vergebliches Ständchen - Johannes Brahms
        </p>
        <p>
          <strong>Maybe becoming a nun is the solution</strong>
          <br />
          <em>#ContemplatingTheConvent</em>
          <br />
          Die junge Nonne, Franz Schubert
          <br />
        </p>
        <p>
          <strong>Another song about women telling men what to do</strong>
          <br />
          <em>#RowSleepLove</em>
          <br />
          Guitare - Georges Bizet
          <br />
        </p>
        <p>
          <strong>
            Finally… Love is in the air? More like, love is in the hair, the clothes, the couch, the
            bed…
          </strong>
          <br />
          <em>#Obsessed</em>
          <br />O luce di quest’anima
          <br />
          Arie der Linda aus „Linda di Chamounix", Gaetano Donizetti
        </p>
        <p>
          <strong>Ok… but he… he who makes me feel…</strong>
          <br />
          <em>#AllTheButterflies</em>
          <br />I feel pretty
          <br />
          Arie der Maria aus „West Side Story“, Leonard Bernstein
        </p>
      </div>
      <Tabs />
    </main>
  );
}
