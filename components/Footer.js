import site, { hoursText, year } from "../lib/site";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <img src="/images/logo.png" alt={site.name} className="foot-logo" width="200" height="37" />
        <p>{site.address.line1}<br />{site.address.line2}</p>
        <p>{hoursText}</p>
        <p className="foot-links">
          <a href={site.links.instagram} target="_blank" rel="noopener noreferrer">Instagram {site.links.instagramHandle}</a>
          <a href={site.links.maps} target="_blank" rel="noopener noreferrer">Find us on Google Maps</a>
        </p>
        <small>© {year} {site.name} All rights reserved.</small>
      </div>
    </footer>
  );
}
