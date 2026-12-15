// Warli-style (tribal art from Maharashtra) jungle animals, one per section.
// Pure inline SVG, ~1 KB each. They animate in once via CSS when the parent
// `.reveal` element becomes `.visible` (see globals.css → "WARLI STORY").

const DOT = "var(--bg)"; // "cut-out" dots/stripes take the page colour

function Ground() {
  return (
    <g className="warli-ground" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M4 74 H116" strokeWidth="1.4" strokeDasharray="2 4" />
      <path d="M12 74 l2 -5 l2 5 M20 74 l1.5 -4 l1.5 4 M100 74 l2 -5 l2 5 M108 74 l1.5 -4 l1.5 4" strokeWidth="1.2" />
    </g>
  );
}

const ANIMALS = {
  peacock: (
    <g>
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M46 58 L39.7 22.5 M46 58 L28 26.8 M46 58 L18.4 34.9 M46 58 L12.2 45.7 M46 58 L10 58" />
      </g>
      <circle cx="39.7" cy="22.5" r="3" /><circle cx="28" cy="26.8" r="3" />
      <circle cx="18.4" cy="34.9" r="3" /><circle cx="12.2" cy="45.7" r="3" /><circle cx="10" cy="58" r="3" />
      <circle cx="39.7" cy="22.5" r="1.1" fill={DOT} /><circle cx="28" cy="26.8" r="1.1" fill={DOT} />
      <circle cx="18.4" cy="34.9" r="1.1" fill={DOT} /><circle cx="12.2" cy="45.7" r="1.1" fill={DOT} /><circle cx="10" cy="58" r="1.1" fill={DOT} />
      <path d="M40 64 C38 52 46 44 56 42 C60 50 58 60 52 66 Z" />
      <path d="M56 44 C60 36 60 28 64 22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="65" cy="20" r="3.6" />
      <path d="M68 19 L74 20.5 L68 22 Z" />
      <path d="M64 17 L61 10 M65 16.5 L65 9 M66 17 L69 10" stroke="currentColor" strokeWidth="1" />
      <circle cx="61" cy="10" r="1" /><circle cx="65" cy="9" r="1" /><circle cx="69" cy="10" r="1" />
      <path d="M48 64 L46 73 M53 64 L55 73" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  ),

  elephant: (
    <g>
      <path d="M26 54 C26 30 44 24 60 24 C80 24 90 34 90 50 L90 54 Z" />
      <circle cx="94" cy="38" r="11" />
      <path d="M104 42 C110 52 108 60 102 66" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 52 V72 M44 52 V72 M74 52 V72 M84 52 V72" stroke="currentColor" strokeWidth="5" />
      <path d="M27 42 C20 46 20 52 22 58" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="97" cy="35" r="1.6" fill={DOT} />
      <g fill={DOT}>
        <circle cx="40" cy="42" r="1.5" /><circle cx="50" cy="37" r="1.5" /><circle cx="60" cy="35" r="1.5" />
        <circle cx="70" cy="37" r="1.5" /><circle cx="80" cy="42" r="1.5" />
      </g>
    </g>
  ),

  tiger: (
    <g>
      <path d="M24 46 C30 40 76 40 82 46 L78 60 L30 60 Z" />
      <circle cx="90" cy="44" r="10" />
      <path d="M83 37 L85 30 L90 35 Z M92 35 L96 30 L98 37 Z" />
      <path d="M32 58 L30 72 M42 58 L41 72 M68 58 L69 72 M77 58 L79 72" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M25 48 C14 44 12 32 20 26" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 44 L40 58 M46 43 L50 59 M56 43 L60 59 M66 43 L70 59" stroke={DOT} strokeWidth="2" />
      <circle cx="94" cy="42" r="1.6" fill={DOT} />
    </g>
  ),

  monkey: (
    <g>
      <path d="M6 10 C40 14 80 6 114 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 11 l4 -6 l3 6 Z M30 12 l3 -5 l3 5 Z M92 9 l4 -6 l3 6 Z M104 10 l3 -5 l3 5 Z" />
      <path d="M60 10 L60 31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="52" cy="29" r="6" />
      <path d="M47 35 L66 35 L57 47 Z" />
      <path d="M57 47 L49 59 L65 59 Z" />
      <path d="M49 37 L41 45 M52 59 L48 70 M62 59 L66 70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M65 56 C80 58 84 46 76 42 C70 40 70 48 75 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="50" cy="28" r="1.2" fill={DOT} />
    </g>
  ),

  deer: (
    <g>
      <path d="M32 44 L72 44 L66 56 L38 56 Z" />
      <path d="M70 45 L80 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 26 L91 30 L79 34 Z" />
      <path d="M80 27 L77 16 M78.5 21 L73 17 M80 27 L84 16 M82.5 21 L88 17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 54 L35 72 M45 55 L44 72 M62 55 L64 72 M67 54 L71 72" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M33 45 L27 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <g fill={DOT}><circle cx="44" cy="49" r="1.4" /><circle cx="52" cy="50" r="1.4" /><circle cx="60" cy="49" r="1.4" /></g>
    </g>
  ),

  birds: (
    <g>
      <path d="M92 74 L92 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M92 58 L82 48 M92 53 L102 43 M92 47 L86 36 M92 47 L98 35" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <g>
        <circle cx="80" cy="44" r="2" /><circle cx="84" cy="34" r="2" /><circle cx="92" cy="30" r="2.2" />
        <circle cx="100" cy="33" r="2" /><circle cx="105" cy="42" r="2" /><circle cx="88" cy="40" r="1.6" /><circle cx="97" cy="39" r="1.6" />
      </g>
      {[[22, 32], [40, 22], [58, 36]].map(([x, y]) => (
        <g key={x} className="warli-bird">
          <path d={`M${x - 7} ${y - 4} L${x} ${y} L${x + 7} ${y - 4}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M${x - 2} ${y - 1} L${x + 5} ${y + 0.5} L${x - 2} ${y + 2} Z`} />
        </g>
      ))}
    </g>
  ),
};

/**
 * Small Warli vignette + caption that "walks in" when its section heading
 * is revealed. Purely decorative, so it is hidden from screen readers.
 */
export default function JungleScene({ animal, caption, align = "end" }) {
  const art = ANIMALS[animal];
  if (!art) return null;
  return (
    <figure className={`warli-scene shrink-0 flex flex-col gap-1.5 ${align === "center" ? "items-center" : "items-end"}`} aria-hidden="true">
      <svg viewBox="0 0 120 80" className="w-24 md:w-32 h-auto warli-art" fill="currentColor">
        <Ground />
        <g className={`warli-animal warli-${animal}`}>{art}</g>
      </svg>
      {caption && (
        <figcaption className={`warli-caption hidden md:block max-w-[320px] ${align === "center" ? "text-center" : "text-right"}`}>{caption}</figcaption>
      )}
    </figure>
  );
}
