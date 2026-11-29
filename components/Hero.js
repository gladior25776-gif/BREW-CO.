import site from "../lib/site";

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-media">
        <div className="cover">
          <div className="zoom">
            <img src="/images/hero.webp" alt="A steaming latte in a white and gold cup on a dark wooden table" width="1920" height="1100" fetchPriority="high" decoding="async" />
            <span className="puff a" /><span className="puff b" /><span className="puff c" />
          </div>
        </div>
      </div>
      <div className="hero-top">
        <h1 className="sr">{site.name} Café, Masab Tank, Hyderabad</h1>
        <img className="hero-logo" src="/images/logo.png" alt={site.name} width="640" height="118" />
        <nav className="hero-nav" aria-label="Main">
          <a href="#top">Home</a><a href="#menu">Menu</a><a href="#visit">Find us</a>
        </nav>
      </div>
      <div className="hero-cta"><a className="btn" href="#menu">View menu</a></div>
    </header>
  );
}
