import React from 'react';

interface ArtworkProps {
  variant:
    | 'hoan-long'
    | 'pho-noi'
    | 'chua-chuong'
    | 'den-da-hoa'
    | 'ga-dong-tao'
    | 'ech-om'
    | 'tuong-ban'
    | 'canh-ca';
  className?: string;
}

export const CustomArtwork: React.FC<ArtworkProps> = ({ variant, className = '' }) => {
  switch (variant) {
    case 'hoan-long':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="skyHL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#ECFDF5" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#skyHL)" />
          <circle cx="320" cy="65" r="28" fill="#F59E0B" opacity="0.25" />
          <circle cx="320" cy="65" r="18" fill="#F59E0B" opacity="0.7" />
          {/* Rolling hills */}
          <path d="M0 220 Q120 185 240 215 T400 205 L400 300 L0 300 Z" fill="#D1FAE5" />
          <path d="M0 245 Q160 225 400 240 L400 300 L0 300 Z" fill="#A7F3D0" />
          {/* Traditional Gate */}
          <rect x="75" y="130" width="16" height="100" fill="#9A3412" rx="2" />
          <rect x="165" y="130" width="16" height="100" fill="#9A3412" rx="2" />
          <path d="M55 135 Q128 102 200 135 L190 145 Q128 120 65 145 Z" fill="#B45309" />
          <path d="M70 118 Q128 92 185 118 L178 126 Q128 106 78 126 Z" fill="#92400E" />
          {/* Kumquat trees with golden fruits */}
          {[250, 305, 352].map((cx, idx) => (
            <g key={cx}>
              <rect x={cx - 4} y="205" width="8" height="30" fill="#78350F" />
              <ellipse cx={cx} cy="190" rx={24 - idx * 2} ry={28 - idx * 2} fill="#15803D" />
              <circle cx={cx - 9} cy="182" r="4" fill="#F59E0B" />
              <circle cx={cx + 8} cy="186" r="4" fill="#D97706" />
              <circle cx={cx} cy="172" r="3.5" fill="#FBBF24" />
              <circle cx={cx - 5} cy="198" r="3.5" fill="#F59E0B" />
              <circle cx={cx + 6} cy="199" r="3.5" fill="#F59E0B" />
            </g>
          ))}
        </svg>
      );

    case 'pho-noi':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#F5EFE6" />
          <circle cx="95" cy="70" r="32" fill="#FDE68A" />
          {/* Pond */}
          <ellipse cx="200" cy="255" rx="180" ry="30" fill="#BAE6FD" opacity="0.65" />
          {/* Temple facade */}
          <rect x="115" y="140" width="170" height="90" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="2" />
          <rect x="135" y="152" width="10" height="78" fill="#991B1B" />
          <rect x="175" y="152" width="10" height="78" fill="#991B1B" />
          <rect x="215" y="152" width="10" height="78" fill="#991B1B" />
          <rect x="255" y="152" width="10" height="78" fill="#991B1B" />
          {/* Curved roof */}
          <path d="M85 148 Q200 105 315 148 L295 156 Q200 124 105 156 Z" fill="#B45309" />
          <path d="M120 118 Q200 84 280 118 L266 126 Q200 98 134 126 Z" fill="#9A3412" />
          {/* Trees */}
          <circle cx="62" cy="180" r="34" fill="#166534" opacity="0.85" />
          <circle cx="338" cy="176" r="36" fill="#15803D" opacity="0.85" />
        </svg>
      );

    case 'chua-chuong':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#FEF7EC" />
          <rect x="0" y="218" width="400" height="82" fill="#E0F2FE" />
          {/* Pagoda */}
          <rect x="115" y="128" width="170" height="78" fill="#FFFDF8" stroke="#E7E5E4" strokeWidth="2" />
          <path d="M88 136 Q200 92 312 136 L296 146 Q200 112 104 146 Z" fill="#9A3412" />
          <path d="M128 106 Q200 72 272 106 L258 114 Q200 88 142 114 Z" fill="#B45309" />
          {/* Bell motif */}
          <path d="M192 152 C192 142, 208 142, 208 152 L212 172 L188 172 Z" fill="#D97706" />
          <circle cx="200" cy="174" r="3" fill="#92400E" />
          {/* Arched stone bridge */}
          <path d="M135 245 Q200 202 265 245 L255 256 Q200 220 145 256 Z" fill="#78716C" />
          {/* Lotus leaves */}
          <ellipse cx="90" cy="252" rx="18" ry="6" fill="#16A34A" opacity="0.7" />
          <ellipse cx="310" cy="248" rx="20" ry="6" fill="#16A34A" opacity="0.7" />
        </svg>
      );

    case 'den-da-hoa':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#F0F9FF" />
          <path d="M0 225 Q200 205 400 225 L400 300 L0 300 Z" fill="#BFDBFE" />
          {/* Multi-roof pavilion */}
          <rect x="105" y="135" width="190" height="72" fill="#FFFBEB" />
          <rect x="125" y="145" width="10" height="62" fill="#9F1239" />
          <rect x="195" y="145" width="10" height="62" fill="#9F1239" />
          <rect x="265" y="145" width="10" height="62" fill="#9F1239" />
          <path d="M75 140 Q200 95 325 140 L306 149 Q200 114 94 149 Z" fill="#B45309" />
          <path d="M115 108 Q200 72 285 108 L272 116 Q200 88 128 116 Z" fill="#9A3412" />
          <circle cx="200" cy="70" r="10" fill="#F59E0B" />
        </svg>
      );

    case 'ga-dong-tao':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#FDF8F2" />
          {/* Ceramic Plate */}
          <ellipse cx="200" cy="172" rx="125" ry="74" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="4" />
          <ellipse cx="200" cy="172" rx="108" ry="62" fill="none" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" opacity="0.45" />
          {/* Golden chicken pieces */}
          <ellipse cx="185" cy="162" rx="52" ry="30" fill="#F59E0B" />
          <ellipse cx="222" cy="175" rx="44" ry="26" fill="#D97706" />
          <ellipse cx="168" cy="184" rx="34" ry="20" fill="#FBBF24" />
          {/* Lime leaves */}
          <path d="M150 155 Q165 142 180 154" stroke="#15803D" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M210 158 Q224 148 238 160" stroke="#15803D" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Dipping bowl */}
          <circle cx="315" cy="222" r="24" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="2" />
          <circle cx="315" cy="222" r="16" fill="#FEF08A" />
          <circle cx="319" cy="218" r="4" fill="#DC2626" />
        </svg>
      );

    case 'ech-om':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#FAF5EF" />
          {/* Terracotta Pot */}
          <ellipse cx="200" cy="215" rx="95" ry="36" fill="#7C2D12" />
          <path d="M105 162 C105 232, 295 232, 295 162 Z" fill="#9A3412" />
          <ellipse cx="200" cy="162" rx="95" ry="34" fill="#B45309" stroke="#7C2D12" strokeWidth="6" />
          {/* Golden braised sauce & herbs */}
          <ellipse cx="200" cy="164" rx="82" ry="25" fill="#F59E0B" />
          <circle cx="172" cy="162" r="14" fill="#D97706" />
          <circle cx="218" cy="168" r="15" fill="#B45309" />
          <circle cx="198" cy="156" r="11" fill="#FBBF24" />
          <ellipse cx="188" cy="165" rx="12" ry="6" fill="#15803D" />
          <ellipse cx="228" cy="158" rx="10" ry="5" fill="#16A34A" />
          {/* Steam wisps */}
          <path d="M170 112 Q160 95 174 78" stroke="#A8A29E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M205 106 Q216 86 202 68" stroke="#A8A29E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M238 114 Q228 96 240 80" stroke="#A8A29E" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'tuong-ban':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#FEF9F2" />
          {/* Terracotta Jar */}
          <path d="M130 120 C110 175, 115 235, 145 248 L235 248 C265 235, 270 175, 250 120 Z" fill="#9A3412" />
          <ellipse cx="190" cy="120" rx="60" ry="18" fill="#7C2D12" />
          <ellipse cx="190" cy="110" rx="50" ry="13" fill="#B45309" />
          {/* Dipping bowl in front */}
          <path d="M242 210 C242 248, 326 248, 326 210 Z" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="3" />
          <ellipse cx="284" cy="210" rx="42" ry="14" fill="#D97706" />
          <ellipse cx="284" cy="210" rx="34" ry="10" fill="#F59E0B" />
          {/* Soybeans */}
          <circle cx="95" cy="238" r="6" fill="#EAB308" />
          <circle cx="110" cy="244" r="6" fill="#CA8A04" />
          <circle cx="84" cy="246" r="5" fill="#FACC15" />
        </svg>
      );

    case 'canh-ca':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="300" fill="#F7FAF5" />
          {/* Soup Bowl */}
          <path d="M75 155 C75 235, 235 235, 235 155 Z" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="3" />
          <ellipse cx="155" cy="155" rx="80" ry="26" fill="#FEF3C7" stroke="#E7E5E4" strokeWidth="2" />
          {/* Golden fish fillets + green herbs */}
          <ellipse cx="142" cy="154" rx="28" ry="12" fill="#F59E0B" />
          <ellipse cx="176" cy="160" rx="22" ry="10" fill="#D97706" />
          <circle cx="122" cy="150" r="8" fill="#16A34A" />
          <circle cx="188" cy="148" r="7" fill="#15803D" />
          {/* Banh Day plate */}
          <ellipse cx="298" cy="202" rx="64" ry="28" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="3" />
          <ellipse cx="284" cy="196" rx="26" ry="16" fill="#F5F5F4" stroke="#E7E5E4" strokeWidth="2" />
          <ellipse cx="314" cy="202" rx="24" ry="14" fill="#FAFAF9" stroke="#E7E5E4" strokeWidth="2" />
        </svg>
      );
  }
};
