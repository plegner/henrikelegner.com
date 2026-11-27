import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('MetrOstinato');

export default function MetrostinatoEnPage() {
  return (
    <main>
      <h1>MetrOstinato</h1>
      <a className="flag" href="/projects" title="German Version">
        <img src="/images/de.png" alt="" width="36" height="36" />
      </a>
      <p>
        <strong>MetrOstinato</strong>, a Project by Henrike Legner and{' '}
        <a href="https://opheliaflassig.de/metrostinato/">Ophelia Flassig</a>, combines aesthetic
        moments in everyday live with a scenic performance at an established cultural location.
      </p>
      <p>
        It is a finalist in the HMTM's <strong>XPLORE competition</strong> for new concert formats.
        The selected students received a production budget of €3,000 to implement and perform their
        idea at a public final on 17 May 2024.
      </p>
      <p>
        <img src="/images/metro-1.jpg" width="600" height="320" style={{ margin: '0 auto' }} />
      </p>
      <p>
        In the first part, on <strong>7 April</strong>, baroque instruments and early music will be
        removed from their usual concert context and made tangible for the city population. At the
        U3 subway stations between Fürstenried West and Brudermühlstrasse, a historical Chaconne by
        Henry Purcell, The Fairy-Queen (1692), is being performed simultaneously and can be
        experienced as a musical safari as you drive past.
      </p>
      <p>
        In the second part, on <strong>17 May</strong>, the sound world of the subway (metro) was in
        sound and images and set in a musical dialogue in the concert hall of the Reaktorhalle
        (Luisenstraße 37a 80333 Munich) that connects past and present.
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
        <em>Photos by Jakob Schad</em>
      </p>
    </main>
  );
}
