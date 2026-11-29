import site, { hoursText, year } from "../lib/site";

export default function Footer() {
  const { address, links } = site;
  return (
    <footer id="visit" className="foot">
      <img className="foot-bg" src="/images/footer.webp" alt="The Brew & Co. counter and illuminated logo wall" width="2000" height="857" loading="lazy" />
      <div className="foot-shade" />
      <div className="foot-card wrap">
        <h2>Visit us</h2>
        <p className="foot-addr">{address.line1}<br />{address.line2}</p>
        <p className="foot-hrs">{hoursText}</p>
        <div className="foot-cta">
          <a className="btn" href={links.maps} target="_blank" rel="noopener noreferrer">Google Maps</a>
          <a className="btn btn-ghost" href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <small>© {year} {site.name} All rights reserved.</small>
      </div>
    </footer>
  );
}
