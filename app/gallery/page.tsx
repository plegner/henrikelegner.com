import { pageMetadata } from '../metadata';
import Tabs from '../tabs';

export const metadata = pageMetadata('Galerie');

export default function GalleryPage() {
  return (
    <main className="wide">
      <h1>Galerie</h1>
      <div className="tabs">
        <a className="active" href="#allgemein">
          Allgemein
        </a>
        <a href="#lied">Lied</a>
        <a href="#konzert">Konzert</a>
        <a href="#oper">Oper</a>
      </div>
      <style>{`.row div { width: 408px; align-self: center; }`}</style>
      <div className="tab active" id="allgemein">
        <div className="row">
          <div>
            <img src="/gallery1/cd-1.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/cd-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/cd-3.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/ascona.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/shoot-1.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/shoot-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/shoot-3.jpg" width="408" />
          </div>
        </div>
      </div>
      <div className="tab" id="lied">
        <div className="row">
          <div>
            <img src="/gallery1/launch-1.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/launch-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/launch-3.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/launch-4.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/london.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/james.jpg" width="408" />
          </div>
        </div>
      </div>
      <div className="tab" id="konzert">
        <div className="row">
          <div>
            <img src="/gallery1/isartal-1.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/isartal-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gretel.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/konzert-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/konzert-1.jpg" width="408" />
          </div>
        </div>
      </div>
      <div className="tab" id="oper">
        <div className="row">
          <div>
            <img src="/gallery1/ariodante-1.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/ariodante-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gans-1.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gans-3.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gans-4.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gans-6.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gans-2.jpg" width="408" />
          </div>
          <div>
            <img src="/gallery1/gans-5.jpg" width="408" />
          </div>
        </div>
      </div>
      <Tabs />
    </main>
  );
}
