/**
 * Original flat illustration for the Surgery Care hero: a patient, a family
 * member and a CareBuddy together in a bright hospital corridor. Drawn in the
 * Samay Care palette. These are illustrated characters, not real people.
 * Deliberately non-clinical: no equipment, no procedure, no signage text.
 */
const TEAL = "#087f73";
const TEAL_DARK = "#005e59";
const TEAL_LIGHT = "#e8f7f4";
const NAVY = "#102b3a";
const WARM = "#e9a23b";
const CORAL = "#d9573f";
const SAGE = "#8fb8ad";
const SAGE_DARK = "#79a79b";
const HAIR = "#1d1d26";
const GREY_HAIR = "#cfd5d8";

export function HeroIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="18 22 604 340" className="h-full w-full" role="img" aria-label={label}>
      {/* corridor */}
      <rect width="640" height="360" fill={TEAL_LIGHT} />
      <rect y="284" width="640" height="76" fill="#d3ebe6" />
      <rect y="236" width="640" height="6" fill="#cfe6e1" />
      <ellipse cx="200" cy="12" rx="46" ry="7" fill="#fff" opacity=".9" />
      <ellipse cx="440" cy="12" rx="46" ry="7" fill="#fff" opacity=".9" />

      {/* window */}
      <rect x="34" y="40" width="118" height="150" rx="8" fill="#fff" stroke="#cfe6e1" strokeWidth="3" />
      <rect x="42" y="48" width="102" height="134" rx="4" fill="#dff3ef" />
      <path d="M93 48v134M42 115h102" stroke="#fff" strokeWidth="4" />

      {/* wayfinding board (shapes only, no text) */}
      <rect x="474" y="44" width="132" height="72" rx="7" fill={TEAL_DARK} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="496" cy={61 + i * 15} r="3.5" fill="#fff" />
          <rect x="512" y={58 + i * 15} width={74 - i * 9} height="6" rx="3" fill="#fff" opacity=".85" />
        </g>
      ))}

      {/* plant */}
      <ellipse cx="596" cy="244" rx="12" ry="30" fill={TEAL} transform="rotate(-18 596 270)" />
      <ellipse cx="612" cy="248" rx="11" ry="28" fill="#14866f" transform="rotate(16 612 272)" />
      <ellipse cx="604" cy="240" rx="10" ry="30" fill={TEAL_DARK} />
      <path d="M586 272h36l-5 38a6 6 0 0 1-6 5h-14a6 6 0 0 1-6-5l-5-38Z" fill="#fff" stroke="#cfe6e1" strokeWidth="2" />

      {/* floor shadow */}
      <ellipse cx="320" cy="338" rx="210" ry="12" fill={NAVY} opacity=".07" />

      {/* ---- family member (left) ---- */}
      <rect x="178" y="296" width="18" height="40" rx="7" fill="#f3e3c3" />
      <rect x="204" y="296" width="18" height="40" rx="7" fill="#f3e3c3" />
      <ellipse cx="187" cy="338" rx="13" ry="5" fill="#7a4a2a" />
      <ellipse cx="213" cy="338" rx="13" ry="5" fill="#7a4a2a" />
      <path d="M166 176Q200 160 234 176L242 300H158Z" fill={WARM} />
      <path d="M178 172Q204 236 226 178" stroke={CORAL} strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="192" y="152" width="16" height="22" rx="6" fill="#c28254" />
      <ellipse cx="180" cy="146" rx="8" ry="17" fill={HAIR} />
      <circle cx="201" cy="138" r="19" fill="#c28254" />
      <path d="M182 136Q182 116 202 116Q222 116 220 138Q212 124 202 124Q190 124 182 136Z" fill={HAIR} />
      <path d="M195 146q6 5 12 0" stroke="#7a3f25" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* arm reaching to the patient's hand */}
      <path d="M232 186Q262 214 280 248" stroke={WARM} strokeWidth="13" fill="none" strokeLinecap="round" />
      <circle cx="282" cy="251" r="7" fill="#c28254" />

      {/* ---- patient in wheelchair (centre) ---- */}
      <circle cx="318" cy="294" r="37" fill="none" stroke={NAVY} strokeWidth="6" />
      <circle cx="318" cy="294" r="6" fill={NAVY} />
      <circle cx="368" cy="326" r="11" fill="none" stroke={NAVY} strokeWidth="5" />
      <path d="M358 282l12 38" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      <path d="M268 204v70M268 204l-17-3" stroke={NAVY} strokeWidth="6" strokeLinecap="round" fill="none" />
      <rect x="268" y="270" width="92" height="10" rx="4" fill={NAVY} />
      <rect x="338" y="282" width="15" height="42" rx="6" fill="#2e4b5c" />
      <ellipse cx="350" cy="326" rx="13" ry="5" fill="#0b1c27" />
      <rect x="274" y="200" width="64" height="78" rx="24" fill={SAGE} />
      <rect x="292" y="250" width="68" height="28" rx="13" fill={SAGE_DARK} />
      <rect x="298" y="176" width="16" height="22" rx="6" fill="#c28254" />
      <circle cx="289" cy="158" r="8" fill={GREY_HAIR} />
      <circle cx="306" cy="178" r="18" fill="#c28254" />
      <path d="M288 176Q288 156 306 156Q324 156 324 178Q316 164 306 164Q296 164 288 176Z" fill={GREY_HAIR} />
      <path d="M300 184q6 5 12 0" stroke="#7a3f25" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M280 216Q290 244 314 258" stroke={SAGE} strokeWidth="12" fill="none" strokeLinecap="round" />
      <circle cx="318" cy="260" r="6.5" fill="#c28254" />

      {/* ---- CareBuddy (right) ---- */}
      <rect x="402" y="256" width="18" height="80" rx="7" fill={NAVY} />
      <rect x="426" y="256" width="18" height="80" rx="7" fill={NAVY} />
      <ellipse cx="411" cy="338" rx="14" ry="5" fill="#0b1c27" />
      <ellipse cx="435" cy="338" rx="14" ry="5" fill="#0b1c27" />
      <rect x="392" y="170" width="64" height="94" rx="22" fill={TEAL} />
      <path d="M412 172l12 14 12-14Z" fill={TEAL_DARK} />
      <path d="M414 176l8 40M434 176l-8 40" stroke="#14866f" strokeWidth="3" fill="none" />
      <rect x="414" y="214" width="18" height="24" rx="3" fill="#fff" stroke="#14866f" strokeWidth="2" />
      <circle cx="423" cy="223" r="4" fill="#a8683c" />
      <rect x="418" y="228" width="10" height="3" rx="1.5" fill={TEAL} />
      <rect x="414" y="150" width="20" height="22" rx="6" fill="#a8683c" />
      <circle cx="424" cy="138" r="20" fill="#a8683c" />
      <path d="M404 138Q404 114 424 114Q444 114 444 138Q436 124 424 124Q412 124 404 138Z" fill={HAIR} />
      <path d="M417 146q7 6 14 0" stroke="#5e2f17" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* arm resting on the patient's shoulder */}
      <path d="M396 188Q366 192 344 212" stroke={TEAL} strokeWidth="15" fill="none" strokeLinecap="round" />
      <circle cx="340" cy="214" r="7.5" fill="#a8683c" />
      <path d="M452 188Q462 220 458 246" stroke={TEAL} strokeWidth="15" fill="none" strokeLinecap="round" />
      <circle cx="458" cy="250" r="7.5" fill="#a8683c" />
    </svg>
  );
}
