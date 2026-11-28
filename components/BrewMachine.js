/* Pure SVG + CSS loop (see .machine in globals.css). Only transform/opacity are animated. */
export default function BrewMachine() {
  return (
    <svg className="machine" viewBox="0 0 320 460" role="img" aria-label="A coffee machine pouring a stream of coffee into a cup">
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A3025" /><stop offset="1" stopColor="#1E120C" /></linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E9BE4E" /><stop offset=".5" stopColor="#B98A1E" /><stop offset="1" stopColor="#E9BE4E" /></linearGradient>
        <linearGradient id="cof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4A2E" /><stop offset="1" stopColor="#3B2216" /></linearGradient>
        <clipPath id="cupin"><path d="M98 354H222V382Q222 418 160 418Q98 418 98 382Z" /></clipPath>
      </defs>
      <rect x="40" y="8" width="240" height="152" rx="26" fill="url(#body)" />
      <rect x="40" y="30" width="240" height="3" fill="url(#gold)" />
      <circle cx="92" cy="86" r="26" fill="#2A1A12" stroke="url(#gold)" strokeWidth="3" />
      <g className="needle"><line x1="92" y1="86" x2="92" y2="67" stroke="#F2B01E" strokeWidth="3" strokeLinecap="round" /></g>
      <circle cx="92" cy="86" r="3.5" fill="#F2B01E" />
      <rect x="150" y="62" width="90" height="10" rx="5" fill="#2A1A12" stroke="#B98A1E" strokeWidth="1.5" />
      <rect className="bar" x="152" y="64" width="86" height="6" rx="3" fill="url(#gold)" />
      <circle className="led" cx="236" cy="102" r="5" fill="#F2B01E" />
      <rect x="124" y="160" width="72" height="26" rx="9" fill="url(#gold)" />
      <rect x="150" y="186" width="20" height="14" rx="4" fill="#2A1A12" />
      <rect className="stream" x="157" y="200" width="6" height="158" rx="3" fill="url(#cof)" />
      <g clipPath="url(#cupin)"><rect className="level" x="98" y="354" width="124" height="66" fill="url(#cof)" /></g>
      <path d="M98 354H222V382Q222 418 160 418Q98 418 98 382Z" fill="#fff" fillOpacity=".4" stroke="#C9A24A" strokeWidth="2.5" />
      <path d="M222 366Q252 366 252 386Q252 406 218 404" fill="none" stroke="#C9A24A" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="160" cy="354" rx="62" ry="8" fill="#fff" fillOpacity=".5" stroke="#C9A24A" strokeWidth="2.5" />
      <ellipse className="surface" cx="160" cy="355" rx="56" ry="5.5" fill="#8A5636" />
      <ellipse cx="160" cy="430" rx="92" ry="13" fill="#fff" stroke="#C9A24A" strokeWidth="2.5" />
      <ellipse cx="160" cy="426" rx="58" ry="7" fill="#F4EFE6" />
      <g className="steam" fill="none" stroke="#C7AE82" strokeWidth="5" strokeLinecap="round">
        <path className="wisp w1" d="M138 336C126 322 148 312 136 296S146 278 138 266" />
        <path className="wisp w2" d="M160 332C148 316 172 306 160 288S170 268 161 254" />
        <path className="wisp w3" d="M182 336C170 322 192 312 180 296S190 278 182 266" />
      </g>
    </svg>
  );
}
