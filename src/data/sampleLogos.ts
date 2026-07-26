import { LogoItem } from '../types';

function createSvgDataUri(svgString: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
}

const solarLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="solarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF6B35"/>
      <stop offset="100%" stop-color="#F7C59F"/>
    </linearGradient>
  </defs>
  <circle cx="200" cy="180" r="110" fill="none" stroke="url(#solarGrad)" stroke-width="16" stroke-dasharray="12 8"/>
  <circle cx="200" cy="180" r="70" fill="url(#solarGrad)"/>
  <path d="M160 180 L200 130 L240 180 Z" fill="#2B2D42"/>
  <text x="200" y="340" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="32" fill="#2B2D42" text-anchor="middle" letter-spacing="4">SOLAR ROASTERS</text>
  <text x="200" y="370" font-family="system-ui, sans-serif" font-weight="600" font-size="14" fill="#FF6B35" text-anchor="middle" letter-spacing="6">SPECIALTY COFFEE</text>
</svg>`;

const auraLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="auraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00F2FE"/>
      <stop offset="100%" stop-color="#4FACFE"/>
    </linearGradient>
  </defs>
  <rect x="50" y="50" width="300" height="300" rx="40" fill="#0F172A"/>
  <path d="M100 200 Q 130 120, 160 200 T 220 200 T 280 200 T 300 200" fill="none" stroke="url(#auraGrad)" stroke-width="18" stroke-linecap="round"/>
  <circle cx="160" cy="200" r="12" fill="#00F2FE"/>
  <circle cx="220" cy="200" r="12" fill="#4FACFE"/>
  <text x="200" y="300" font-family="system-ui, sans-serif" font-weight="900" font-size="30" fill="#FFFFFF" text-anchor="middle" letter-spacing="8">AURA</text>
  <text x="200" y="325" font-family="system-ui, sans-serif" font-weight="500" font-size="12" fill="#38BDF8" text-anchor="middle" letter-spacing="5">AUDIO LABS</text>
</svg>`;

const apexLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <polygon points="200,60 320,310 80,310" fill="none" stroke="#10B981" stroke-width="20" stroke-linejoin="round"/>
  <polygon points="200,120 270,270 130,270" fill="#10B981"/>
  <circle cx="200" cy="190" r="24" fill="#064E3B"/>
  <text x="200" y="360" font-family="system-ui, sans-serif" font-weight="800" font-size="28" fill="#111827" text-anchor="middle" letter-spacing="6">APEX TECH</text>
</svg>`;

const nomadLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <path d="M80 280 L160 140 L220 230 L270 160 L330 280 Z" fill="none" stroke="#334155" stroke-width="16" stroke-linejoin="round"/>
  <path d="M160 140 L180 175 L140 175 Z" fill="#334155"/>
  <path d="M270 160 L285 185 L255 185 Z" fill="#334155"/>
  <circle cx="200" cy="80" r="18" fill="#E2E8F0" stroke="#334155" stroke-width="6"/>
  <text x="200" y="335" font-family="Georgia, serif" font-weight="700" font-size="28" fill="#1E293B" text-anchor="middle" letter-spacing="5">NOMAD</text>
  <text x="200" y="360" font-family="system-ui, sans-serif" font-weight="600" font-size="11" fill="#64748B" text-anchor="middle" letter-spacing="4">ALPINE CLUB</text>
</svg>`;

const botanicaLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <path d="M200 70 C130 150 130 270 200 310 C270 270 270 150 200 70 Z" fill="none" stroke="#059669" stroke-width="12"/>
  <path d="M200 110 L200 280 M200 160 Q230 140 240 170 M200 200 Q170 180 160 210 M200 230 Q225 215 235 240" fill="none" stroke="#059669" stroke-width="8" stroke-linecap="round"/>
  <text x="200" y="355" font-family="Times New Roman, serif" font-style="italic" font-size="26" fill="#065F46" text-anchor="middle" letter-spacing="3">Botanica</text>
  <text x="200" y="380" font-family="system-ui, sans-serif" font-weight="600" font-size="10" fill="#10B981" text-anchor="middle" letter-spacing="4">ORGANIC ESSENCE</text>
</svg>`;

export const SAMPLE_LOGOS: LogoItem[] = [
  {
    id: 'solar-coffee',
    name: 'Solar Roasters',
    url: createSvgDataUri(solarLogoSvg),
    width: 400,
    height: 400,
    aspectRatio: 1,
    isSample: true,
  },
  {
    id: 'aura-audio',
    name: 'Aura Audio',
    url: createSvgDataUri(auraLogoSvg),
    width: 400,
    height: 400,
    aspectRatio: 1,
    isSample: true,
  },
  {
    id: 'apex-tech',
    name: 'Apex Tech',
    url: createSvgDataUri(apexLogoSvg),
    width: 400,
    height: 400,
    aspectRatio: 1,
    isSample: true,
  },
  {
    id: 'nomad-club',
    name: 'Nomad Alpine',
    url: createSvgDataUri(nomadLogoSvg),
    width: 400,
    height: 400,
    aspectRatio: 1,
    isSample: true,
  },
  {
    id: 'botanica-leaf',
    name: 'Botanica Essence',
    url: createSvgDataUri(botanicaLogoSvg),
    width: 400,
    height: 400,
    aspectRatio: 1,
    isSample: true,
  },
];
