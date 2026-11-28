/* Real espresso photo + light CSS overlays (stream shimmer, drops, rising glass level, steam).
   Overlays are positioned in % of the photo, so they stay aligned at any size. */
export default function HeroPour() {
  return (
    <div className="pour" role="img" aria-label="Espresso pouring from a coffee machine into a glass">
      <div className="pour-in">
        <img src="/images/hero-pour.webp" alt="" width="1000" height="1250" fetchPriority="high" decoding="async" />
        <span className="fill" />
        <span className="flow" />
        <span className="drop" />
        <span className="puff p1" /><span className="puff p2" /><span className="puff p3" />
      </div>
    </div>
  );
}
