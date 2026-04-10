type LogoColor = "black" | "white";

interface LogoProps {
  color?: LogoColor;
}

export const Logo = ({ color = "black" }: LogoProps) => {
  const isWhite = color === "white";

  const primary      = isWhite ? "#ffffff" : "#111111";
  const ovalFill     = isWhite ? "#ffffff" : "#111111";
  const ovalStroke   = isWhite ? "#ffffff" : "#111111";
  const windowStroke = isWhite ? "#111111" : "#666666";
  const innerRing    = isWhite ? "#cccccc" : "#444444";
  const divider      = isWhite ? "#dddddd" : "#222222";

  return (
    <svg
      width="180"
      viewBox="0 0 700 260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        id="emblem-group"
        transform="translate(145,130) scale(0.82) translate(-145,-130)"
      >
        <ellipse cx="145" cy="130" rx="98" ry="118" fill="none" stroke={ovalStroke} strokeWidth="2.5" />
        <ellipse cx="145" cy="130" rx="90" ry="110" fill={ovalFill} />
        <ellipse cx="145" cy="130" rx="86" ry="106" fill="none" stroke={innerRing} strokeWidth="0.8" opacity="0.5" />

        <rect x="141" y="52" width="8" height="156" fill={windowStroke} stroke={windowStroke} strokeWidth="0.5" />

        <path d="M100,72 Q100,62 110,62 L141,62 L141,68 Q125,68 120,72 Z" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="1.2" />
        <path d="M190,72 Q190,62 180,62 L149,62 L149,68 Q165,68 170,72 Z" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="1.2" />

        <rect x="104" y="80"  width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="117" y="80"  width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="104" y="102" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="117" y="102" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <line x1="98" y1="122" x2="141" y2="122" stroke={windowStroke} strokeWidth="1.2" />
        <line x1="98" y1="126" x2="141" y2="126" stroke={windowStroke} strokeWidth="1.2" />
        <rect x="104" y="132" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="117" y="132" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="104" y="154" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="117" y="154" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="104" y="176" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="117" y="176" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />

        <rect x="153" y="80"  width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="166" y="80"  width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="153" y="102" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="166" y="102" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <line x1="149" y1="122" x2="192" y2="122" stroke={windowStroke} strokeWidth="1.2" />
        <line x1="149" y1="126" x2="192" y2="126" stroke={windowStroke} strokeWidth="1.2" />
        <rect x="153" y="132" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="166" y="132" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="153" y="154" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="166" y="154" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="153" y="176" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <rect x="166" y="176" width="20" height="16" rx="1" fill={isWhite ? windowStroke : "none"} stroke={windowStroke} strokeWidth="0.8" />
        <line x1="98" y1="196" x2="192" y2="196" stroke={windowStroke} strokeWidth="1.2" />
      </g>

      <line x1="272" y1="55" x2="272" y2="205" stroke={divider} strokeWidth="0.8" />

      <text
        x="312"
        y="94"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="20"
        fill={primary}
        letterSpacing="10"
        fontWeight="700"
      >
        THE
      </text>

      <text
        x="308"
        y="172"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="68"
        fill={primary}
        letterSpacing="4"
        fontWeight="700"
      >
        PINNACLE
      </text>

      <rect x="312" y="184" width="400" height="1.2" fill={primary} opacity="0.35" />
    </svg>
  );
};