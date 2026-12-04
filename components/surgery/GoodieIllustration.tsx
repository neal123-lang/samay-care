import { Gift } from "lucide-react";

/**
 * Small original illustrations for the Goodie Bag items, drawn in the Samay
 * Care palette. They are decorative (aria-hidden): the item name beside each
 * one carries the meaning. Keyed by the catalogue's gift `code`; an unknown
 * code falls back to a plain gift icon so a new catalogue item never breaks.
 */
const TEAL = "#087f73";
const TEAL_DARK = "#005e59";
const TEAL_LIGHT = "#e8f7f4";
const NAVY = "#102b3a";
const WARM = "#e9a23b";

function TeaCoffeeVoucher() {
  return (
    <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden="true">
      {/* ticket */}
      <path
        d="M14 22h132a6 6 0 0 1 6 6v18a8 8 0 0 0 0 16v18a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V62a8 8 0 0 0 0-16V28a6 6 0 0 1 6-6Z"
        fill={TEAL_LIGHT}
        stroke={TEAL}
        strokeWidth="2.5"
      />
      <path d="M112 26v58" stroke={TEAL} strokeWidth="2" strokeDasharray="4 5" />
      {/* cup */}
      <path d="M32 50h48v14a18 18 0 0 1-18 18h-12a18 18 0 0 1-18-18V50Z" fill={TEAL} />
      <path d="M80 54h6a7 7 0 0 1 0 14h-6" fill="none" stroke={TEAL} strokeWidth="4" strokeLinecap="round" />
      <rect x="26" y="84" width="60" height="4" rx="2" fill={TEAL_DARK} />
      {/* steam */}
      <path d="M46 42c-4-5 4-8 0-14M58 42c-4-5 4-8 0-14M70 42c-4-5 4-8 0-14" fill="none" stroke={WARM} strokeWidth="3" strokeLinecap="round" />
      {/* value stub */}
      <text x="129" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill={NAVY} fontFamily="system-ui, sans-serif">
        ₹599
      </text>
    </svg>
  );
}

function WelcomeKit() {
  return (
    <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden="true">
      {/* book */}
      <rect x="94" y="46" width="46" height="46" rx="4" fill={TEAL_DARK} transform="rotate(8 117 69)" />
      <rect x="99" y="50" width="38" height="4" rx="2" fill={TEAL_LIGHT} transform="rotate(8 118 52)" />
      <rect x="99" y="59" width="26" height="3" rx="1.5" fill={TEAL_LIGHT} opacity=".7" transform="rotate(8 112 60)" />
      {/* fruit */}
      <circle cx="46" cy="42" r="14" fill={WARM} />
      <circle cx="68" cy="38" r="13" fill="#d9573f" />
      <circle cx="58" cy="30" r="12" fill={TEAL} />
      <path d="M58 19c0-4 3-6 6-6" fill="none" stroke={TEAL_DARK} strokeWidth="2.5" strokeLinecap="round" />
      {/* basket */}
      <path d="M26 52h68l-8 40a8 8 0 0 1-8 6H42a8 8 0 0 1-8-6l-8-40Z" fill={TEAL_LIGHT} stroke={TEAL} strokeWidth="2.5" />
      <path d="M30 66h60M33 80h54" stroke={TEAL} strokeWidth="2" opacity=".6" />
      <path d="M44 52V92M60 52V98M76 52V92" stroke={TEAL} strokeWidth="2" opacity=".6" />
    </svg>
  );
}

function GetWellSoonKit() {
  return (
    <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden="true">
      {/* gift box */}
      <rect x="34" y="52" width="92" height="46" rx="5" fill={TEAL_LIGHT} stroke={TEAL} strokeWidth="2.5" />
      <rect x="28" y="40" width="104" height="18" rx="5" fill={TEAL} />
      <rect x="74" y="40" width="12" height="58" fill={WARM} />
      {/* bow */}
      <path d="M80 40c-8-14-26-12-22-3 3 6 14 5 22 3Zm0 0c8-14 26-12 22-3-3 6-14 5-22 3Z" fill={WARM} stroke="#c8841f" strokeWidth="1.5" />
      {/* heart tag */}
      <path d="M118 22c0-6 8-8 11-3 3-5 11-3 11 3 0 7-11 13-11 13s-11-6-11-13Z" fill="#d9573f" transform="translate(-10 -4)" />
      <path d="M44 74h22" stroke={TEAL} strokeWidth="3" strokeLinecap="round" />
      <path d="M44 84h16" stroke={TEAL} strokeWidth="3" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

const illustrations: Record<string, () => React.JSX.Element> = {
  tea_coffee_voucher: TeaCoffeeVoucher,
  welcome_kit: WelcomeKit,
  get_well_soon_kit: GetWellSoonKit,
};

export function GoodieIllustration({ code }: { code: string }) {
  const Art = illustrations[code];
  return (
    <div className="mx-auto flex h-28 w-44 items-center justify-center">
      {Art ? <Art /> : <Gift className="h-12 w-12 text-teal" aria-hidden="true" />}
    </div>
  );
}
