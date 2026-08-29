function svgPlaceholder(label, colors, w = 1200, h = 900) {
  const [bg, accent, text] = colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="${accent}"/>
    </linearGradient>
    <radialGradient id="r" cx="70%" cy="30%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#r)"/>
  <circle cx="${w * 0.75}" cy="${h * 0.35}" r="80" fill="${accent}" opacity="0.15"/>
  <circle cx="${w * 0.75}" cy="${h * 0.35}" r="120" fill="none" stroke="${accent}" stroke-width="1" opacity="0.2"/>
  <circle cx="${w * 0.75}" cy="${h * 0.35}" r="180" fill="none" stroke="${accent}" stroke-width="1" opacity="0.1"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${text}" font-family="system-ui,sans-serif" font-size="28" font-weight="700" letter-spacing="6">${label}</text>
  <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="${text}" opacity="0.5" font-family="system-ui,sans-serif" font-size="12" letter-spacing="4">PLACEHOLDER ASSET</text>
</svg>`;
}

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "public");

const assets = [
  ["logos/superyou.svg", svgPlaceholder("SUPERYOU", ["#1a1917", "#c8ff00", "#f4f0e8"], 320, 120)],
  ["logos/gozero.svg", svgPlaceholder("GOZERO", ["#1a1917", "#ff6b2c", "#f4f0e8"], 320, 120)],
  ["projects/superyou/cover.svg", svgPlaceholder("SUPERYOU", ["#121110", "#c8ff00", "#f4f0e8"])],
  ["projects/superyou/hero.svg", svgPlaceholder("SUPERYOU CAMPAIGN", ["#0f0e0d", "#a3cc00", "#f4f0e8"], 1600, 900)],
  ["projects/superyou/asset-1.svg", svgPlaceholder("CAMPAIGN 01", ["#1a1917", "#c8ff00", "#f4f0e8"])],
  ["projects/superyou/asset-2.svg", svgPlaceholder("SOCIAL 02", ["#121110", "#d4a574", "#f4f0e8"])],
  ["projects/gozero/cover.svg", svgPlaceholder("GOZERO", ["#121110", "#ff6b2c", "#f4f0e8"])],
  ["projects/gozero/hero.svg", svgPlaceholder("GOZERO BRAND FILM", ["#0f0e0d", "#ff6b2c", "#f4f0e8"], 1600, 900)],
  ["projects/gozero/asset-1.svg", svgPlaceholder("CAMPAIGN 01", ["#1a1917", "#ff6b2c", "#f4f0e8"])],
  ["projects/gozero/asset-2.svg", svgPlaceholder("BRAND FILM", ["#121110", "#c8ff00", "#f4f0e8"])],
  ["assets/services/strategy.svg", svgPlaceholder("STRATEGY", ["#121110", "#c8ff00", "#f4f0e8"])],
  ["assets/services/performance.svg", svgPlaceholder("PERFORMANCE", ["#121110", "#ff6b2c", "#f4f0e8"])],
  ["assets/services/content.svg", svgPlaceholder("CONTENT", ["#121110", "#d4a574", "#f4f0e8"])],
  ["assets/services/production.svg", svgPlaceholder("PRODUCTION", ["#121110", "#c8ff00", "#f4f0e8"])],
  ["assets/services/campaigns.svg", svgPlaceholder("CAMPAIGNS", ["#121110", "#ff6b2c", "#f4f0e8"])],
  ["assets/services/experiences.svg", svgPlaceholder("EXPERIENCES", ["#121110", "#c8ff00", "#f4f0e8"])],
  ["assets/industries/real-estate.svg", svgPlaceholder("REAL ESTATE", ["#121110", "#8a8580", "#f4f0e8"])],
  ["assets/industries/jewellery.svg", svgPlaceholder("JEWELLERY", ["#121110", "#d4a574", "#f4f0e8"])],
  ["assets/industries/beauty.svg", svgPlaceholder("BEAUTY", ["#121110", "#ffb4c4", "#f4f0e8"])],
  ["assets/industries/automotive.svg", svgPlaceholder("AUTOMOTIVE", ["#121110", "#6b7280", "#f4f0e8"])],
  ["assets/industries/d2c.svg", svgPlaceholder("D2C", ["#121110", "#c8ff00", "#f4f0e8"])],
  ["assets/industries/tech.svg", svgPlaceholder("TECH", ["#121110", "#60a5fa", "#f4f0e8"])],
  ["assets/industries/lifestyle.svg", svgPlaceholder("LIFESTYLE", ["#121110", "#ff6b2c", "#f4f0e8"])],
  ["assets/industries/hospitality.svg", svgPlaceholder("HOSPITALITY", ["#121110", "#d4a574", "#f4f0e8"])],
  ["assets/insights/placeholder-1.svg", svgPlaceholder("INSIGHTS", ["#121110", "#c8ff00", "#f4f0e8"], 800, 533)],
  ["assets/insights/placeholder-2.svg", svgPlaceholder("PERFORMANCE", ["#121110", "#ff6b2c", "#f4f0e8"], 800, 533)],
  ["assets/insights/placeholder-3.svg", svgPlaceholder("CULTURE", ["#121110", "#d4a574", "#f4f0e8"], 800, 533)],
];

for (const [rel, content] of assets) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

console.log(`Generated ${assets.length} placeholder assets.`);
