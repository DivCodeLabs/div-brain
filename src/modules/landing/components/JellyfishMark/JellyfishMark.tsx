interface JellyfishMarkProps {
  size?: number;
  className?: string;
}

export function JellyfishMark({ size = 200, className }: JellyfishMarkProps) {
  const id = "jf-grad";
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 200 250"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id} cx="50%" cy="38%" r="50%">
          <stop offset="0%"   stopColor="#24bbe5" stopOpacity="0.9" />
          <stop offset="45%"  stopColor="#62c4b0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#548fcc" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Bell */}
      <ellipse cx="100" cy="88" rx="76" ry="62" fill={`url(#${id})`} opacity="0.85" />
      <ellipse cx="100" cy="92" rx="58" ry="28" fill="rgba(36,187,229,0.12)" />

      {/* Tentacles */}
      <path d="M70 148 Q62 170 74 190 Q82 208 70 224" stroke="#62c4b0" strokeWidth="2" strokeLinecap="round" opacity="0.7">
        <animate attributeName="d" dur="3.8s" repeatCount="indefinite"
          values="M70 148 Q62 170 74 190 Q82 208 70 224;M70 148 Q78 170 66 190 Q58 208 70 224;M70 148 Q62 170 74 190 Q82 208 70 224" />
      </path>
      <path d="M85 152 Q80 176 90 196 Q96 214 84 232" stroke="#24bbe5" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
        <animate attributeName="d" dur="4.2s" repeatCount="indefinite"
          values="M85 152 Q80 176 90 196 Q96 214 84 232;M85 152 Q92 176 82 196 Q76 214 88 232;M85 152 Q80 176 90 196 Q96 214 84 232" />
      </path>
      <path d="M100 154 Q100 178 100 200 Q100 218 92 236" stroke="#548fcc" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
        <animate attributeName="d" dur="3.5s" repeatCount="indefinite"
          values="M100 154 Q100 178 100 200 Q100 218 92 236;M100 154 Q106 178 100 200 Q94 218 106 236;M100 154 Q100 178 100 200 Q100 218 92 236" />
      </path>
      <path d="M115 152 Q120 176 110 196 Q104 214 116 232" stroke="#24bbe5" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
        <animate attributeName="d" dur="4.6s" repeatCount="indefinite"
          values="M115 152 Q120 176 110 196 Q104 214 116 232;M115 152 Q108 176 118 196 Q124 214 112 232;M115 152 Q120 176 110 196 Q104 214 116 232" />
      </path>
      <path d="M130 148 Q138 170 126 190 Q118 208 130 224" stroke="#62c4b0" strokeWidth="2" strokeLinecap="round" opacity="0.7">
        <animate attributeName="d" dur="4s" repeatCount="indefinite"
          values="M130 148 Q138 170 126 190 Q118 208 130 224;M130 148 Q122 170 134 190 Q142 208 130 224;M130 148 Q138 170 126 190 Q118 208 130 224" />
      </path>
    </svg>
  );
}
