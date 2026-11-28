import site from "../lib/site";
export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" aria-label={`${site.name} home`}><img src="/images/logo.png" alt={site.name} className="nav-logo" width="160" height="30" /></a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#about">About</a><a href="#menu">Menu</a><a href="#gallery">Gallery</a>
          <a href="#visit" className="btn btn-gold btn-sm">Visit</a>
        </nav>
      </div>
    </header>
  );
}
