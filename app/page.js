import site, { hoursText } from "../lib/site";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import BrewMachine from "../components/BrewMachine";
import Beans from "../components/Beans";

export default function Home() {
  const { links, address } = site;
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero">
          <Beans />
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1>{site.tagline}</h1>
              <p>{site.intro}</p>
              <p className="hours">{hoursText}</p>
              <div className="cta">
                <a className="btn btn-gold" href={links.maps} target="_blank" rel="noopener noreferrer">Get directions</a>
                <a className="btn btn-line" href={links.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
              </div>
            </div>
            <div className="stage"><BrewMachine /></div>
          </div>
        </section>

        <section id="about" className="sec alt">
          <div className="wrap about">
            <img className="boards" src="/images/boards.webp" alt="Ground coffee, beans and a latte on wooden boards" width="1075" height="681" loading="lazy" />
            <div>
              <h2>A quiet corner for good coffee</h2>
              <p>{site.about}</p>
            </div>
          </div>
        </section>

        <section id="menu" className="sec">
          <div className="wrap">
            <h2>On the menu</h2>
            <ul className="menu">
              {site.menu.map((m) => (
                <li key={m.name}><strong>{m.name}</strong><span>{m.desc}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="gallery" className="sec alt">
          <div className="wrap">
            <h2>From our counter</h2>
            <div className="gallery">
              <img className="g1" src="/images/cup-beans.webp" alt="Coffee beans spilling from an upturned cup" width="1200" height="800" loading="lazy" />
              <img className="g2" src="/images/latte-cup.webp" alt="A steaming latte in a white and gold cup" width="1200" height="640" loading="lazy" />
              <img className="g3" src="/images/beans-pattern.webp" alt="Illustrated coffee bean pattern" width="1200" height="1200" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="visit" className="sec">
          <div className="wrap visit">
            <h2>Visit us</h2>
            <p className="addr">{address.line1}<br />{address.line2}</p>
            <p className="hours">{hoursText}</p>
            <div className="cta">
              <a className="btn btn-gold" href={links.maps} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
              <a className="btn btn-line" href={links.instagram} target="_blank" rel="noopener noreferrer">{links.instagramHandle} on Instagram</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
