import site from "../lib/site";
import Reveal from "./Reveal";

export default function Menu() {
  let i = 0;
  return (
    <section id="menu" className="menu-sec">
      <div className="wrap">
        <Reveal as="h2" className="menu-title">Our menu</Reveal>
        {site.menu.map((g) => (
          <div className="group" key={g.group}>
            <Reveal as="h3">{g.group}</Reveal>
            <ul className="cards">
              {g.items.map((m) => (
                <Reveal as="li" className="card" delay={(i++ % 4) * 90} key={m.name}>
                  <img src={m.image} alt={m.name} width="320" height="320" loading="lazy" />
                  <div><strong>{m.name}</strong><span>{m.desc}</span></div>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
