import { pageMetadata } from './metadata';

export const metadata = pageMetadata();

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="image" />
        <div className="text">
          <div className="text-wrap">
            <h1>
              <img alt="Henrike" src="/svg/henrike1.svg" style={{ width: '3.87em' }} />
              <br />
              <img alt="Legner" src="/svg/legner1.svg" style={{ width: '3.43em' }} />
              <br />
              <span className="subtitle">
                <img alt="Soprano" src="/svg/soprano1.svg" style={{ width: '4.81em' }} />
              </span>
            </h1>
            <a className="cd" href="/cd">
              <img alt="CD Cover" src="/images/cd.jpg" width="90" height="90" />
              <div className="body">
                <div className="tag">Neu</div>
                <h2>Von der Liebe Zaubermacht</h2>
                <p>Henrike Legner, Sopran • Gerold Huber, Klavier</p>
                <p>Nominiert für den Preis der Deutschen Schallplattenkritik</p>
              </div>
            </a>
            <p className="quote">
              <a
                href="https://www.br.de/mediathek/podcast/klassik-aktuell/interview-mit-henrike-legner/2111493"
                target="_blank"
              >
                “Unbedingt reinhören!”<span>– BR Klassik Aktuell Podcast</span>
              </a>
            </p>
            <p className="quote">
              <a
                href="https://www.sueddeutsche.de/muenchen/bayerische-theaterakademie-musikhochschule-muenchen-haendel-ariodante-kritik-1.5570915"
                target="_blank"
              >
                “Eine Verheißung fürs Barockfach.”<span>– Süddeutsche Zeitung</span>
              </a>
            </p>
            <p className="quote">
              <a href="/images/fono-forum.pdf" target="_blank">
                “Barockglänzend, sakralbrillant, mädchenhaft klar […]. Ein großes Talent.”
                <span>– Fono Forum</span>
              </a>
            </p>
            <p className="quote">
              <a
                href="https://www.sueddeutsche.de/muenchen/achill-unter-den-maedchen-oper-kritik-prinzregententheater-wolfgang-andreas-schultz-1.5771375"
                target="_blank"
              >
                “Sie füllt ihre Koloratursopran-Partie mit großer Flexibilität und Virtuosität ganz
                lupenrein aus.”<span>– Süddeutsche Zeitung</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
