// Cover art: one drawn icon per post, chosen from the title. No photos, so nothing can go missing.
// To choose one by hand, add "icon": "<name>" to the post's front matter.
const s = d => `<path class="ln" pathLength="1" d="${d}"/>`, f = d => `<path class="fi" d="${d}"/>`;
export const ICONS = {
  mail: f('M6 14h36v24H6z') + s('M6 14h36v24H6zM6 15l18 14 18-14'),
  play: f('M5 11h38v26H5z') + s('M5 11h38v26H5zM20 18l10 6-10 6z'),
  barcode: f('M5 11h38v26H5z') + s('M5 11h38v26H5zM12 17v14M17 17v14M21 17v14M27 17v14M31 17v14M36 17v14'),
  calendar: f('M7 18h34v23H7z') + s('M7 10h34v31H7zM7 18h34M16 6v8M32 6v8M15 25h4M22 25h4M29 25h4M15 32h4M22 32h4'),
  tag: f('M6 25 24 7h17v17L23 42z') + s('M6 25 24 7h17v17L23 42zM33 15h.1'),
  key: f('M5 24a10 10 0 1 0 20 0 10 10 0 1 0-20 0') + s('M5 24a10 10 0 1 0 20 0 10 10 0 1 0-20 0M25 24h18M37 24v8M31 24v6'),
  phone: f('M14 5h20v38H14z') + s('M14 5h20v38H14zM21 37h6'),
  call: f('M10 6h8l4 10-5 4c2 5 6 9 11 11l4-5 10 4v8c0 2-2 4-4 4C21 41 7 27 6 10c0-2 2-4 4-4z') + s('M10 6h8l4 10-5 4c2 5 6 9 11 11l4-5 10 4v8c0 2-2 4-4 4C21 41 7 27 6 10c0-2 2-4 4-4z'),
  chat: f('M6 9h36v25H22l-9 8v-8H6z') + s('M6 9h36v25H22l-9 8v-8H6zM14 18h20M14 25h13'),
  spark: f('M22 7l5 13 13 5-13 5-5 13-5-13-13-5 13-5z') + s('M22 7l5 13 13 5-13 5-5 13-5-13-13-5 13-5zM39 5v8M35 9h8'),
  agent: f('M8 16h32v24H8z') + s('M8 16h32v24H8zM24 16V8M21 7h6M17 25v4M31 25v4M19 35h10M4 25v6M44 25v6'),
  bag: f('M8 16h32l3 26H5z') + s('M8 16h32l3 26H5zM16 21v-7a8 8 0 0 1 16 0v7'),
  box: f('M6 15l18-8 18 8v19l-18 8-18-8z') + s('M6 15l18-8 18 8v19l-18 8-18-8zM6 15l18 8 18-8M24 23v19M15 11l18 8'),
  mic: f('M18 6h12v20H18z') + s('M18 12a6 6 0 0 1 12 0v10a6 6 0 0 1-12 0zM11 21a13 13 0 0 0 26 0M24 34v8M17 42h14'),
  browser: f('M5 9h38v9H5z') + s('M5 9h38v30H5zM5 18h38M11 14h.1M16 14h.1M24 23v9M20 28l4 4 4-4'),
  photo: f('M6 34l11-11 8 8 6-6 11 10v5H6z') + s('M6 9h36v31H6zM6 34l11-11 8 8 6-6 11 10M31 17h.1'),
  coins: f('M6 14c0-4 24-4 24 0v20c0 5-24 5-24 0z') + s('M6 14c0 5 24 5 24 0s-24-5-24 0v20c0 5 24 5 24 0V14M6 24c0 5 24 5 24 0M30 24c6-1 12 0 12 3v9c0 4-7 5-13 4M30 31c5 0 12-1 12-4'),
  people: f('M10 16a7 7 0 1 0 14 0 7 7 0 1 0-14 0M4 40c0-16 26-16 26 0z') + s('M10 16a7 7 0 1 0 14 0 7 7 0 1 0-14 0M4 40c0-16 26-16 26 0zM29 10a6 6 0 1 1 2 11M35 27c5 1 9 5 9 13h-7'),
  bulb: f('M12 20a12 12 0 1 1 19 10v5H17v-5a12 12 0 0 1-5-10z') + s('M12 20a12 12 0 1 1 19 10v5H17v-5a12 12 0 0 1-5-10zM18 41h12M24 35V24M19 20l5 4 5-4'),
  search: f('M7 20a13 13 0 1 0 26 0 13 13 0 1 0-26 0') + s('M7 20a13 13 0 1 0 26 0 13 13 0 1 0-26 0M30 30l12 12M14 20h12M20 14v12'),
  list: f('M9 6h30v36H9z') + s('M9 6h30v36H9zM15 15l2 2 4-4M25 15h8M15 25l2 2 4-4M25 25h8M15 35l2 2 4-4M25 35h8'),
  shield: f('M24 5l16 6v12c0 10-7 16-16 20C15 39 8 33 8 23V11z') + s('M24 5l16 6v12c0 10-7 16-16 20C15 39 8 33 8 23V11zM24 15v11M24 33v.1'),
  copy: f('M16 14h25v28H16z') + s('M16 14h25v28H16zM16 34H7V6h25v8M22 23h13M22 30h13'),
  bill: f('M10 5h28v38l-5-4-4 4-5-4-5 4-4-4-5 4z') + s('M10 5h28v38l-5-4-4 4-5-4-5 4-4-4-5 4zM17 14h14M17 21h14M17 28h7'),
  sheet: f('M6 8h36v9H6z') + s('M6 8h36v32H6zM6 17h36M6 25h36M6 33h36M18 17v23M30 17v23'),
  chart: f('M8 26h8v14H8zM20 18h8v22h-8zM32 9h8v31h-8z') + s('M8 26h8v14H8zM20 18h8v22h-8zM32 9h8v31h-8zM4 43h40'),
  cursor: f('M5 8h38v26H5z') + s('M5 8h38v26H5zM19 15l13 6-6 2-2 6zM16 41h16'),
  scales: f('M4 26l7-14 7 14c0 7-14 7-14 0zM30 26l7-14 7 14c0 7-14 7-14 0z') + s('M24 6v35M15 41h18M11 12h26M4 26l7-14 7 14c0 7-14 7-14 0zM30 26l7-14 7 14c0 7-14 7-14 0z'),
  wrench: f('M30 6a11 11 0 0 0-10 15L6 35l7 7 14-14A11 11 0 0 0 42 16l-7 5-7-7 5-7z') + s('M30 6a11 11 0 0 0-10 15L6 35l7 7 14-14A11 11 0 0 0 42 16l-7 5-7-7 5-7z'),
};
const RULES = [
  [/barcode|label/, 'barcode'], [/duplicate/, 'copy'], [/calendar|leave|schedule/, 'calendar'], [/budget template|monthly budget|aging report|receivable/, 'chart'],
  [/xlookup|vlookup|sumifs|countifs|spill|formula|excel|sheets/, 'sheet'], [/vs |compared|versus/, 'scales'],
  [/prompts?\b/, 'chat'], [/\bvoice|quick write|dictat|skydive/, 'mic'], [/computer use/, 'cursor'], [/agent/, 'agent'], [/video|youtube|shorts|reel/, 'play'],
  [/photoshop|lightroom|photo|image/, 'photo'], [/business email|gmail|outlook|email/, 'mail'], [/chrome|browser|safari|edge/, 'browser'],
  [/invoice|receipt/, 'bill'], [/two-step|password|passkey|2sv/, 'key'], [/impersonation|call|sms|text scam/, 'call'], [/scam|fraud|phishing|flaw|hack/, 'shield'],
  [/raise prices|pricing|discount/, 'tag'], [/amazon|fba|shipping|delivery/, 'box'], [/etsy|shopify|shop|store/, 'bag'], [/checklist|requirements|approval/, 'list'],
  [/paypal|payout|payment|adsense|income|tax/, 'coins'], [/index|google|seo|search/, 'search'], [/customer|audience|team|hire/, 'people'],
  [/idea|validate|startup/, 'bulb'], [/iphone|android|phone/, 'phone'], [/ai|chatgpt|claude|gemini/, 'spark'],
];
const BY_SECTION = { 'ai-at-work': 'spark', 'ai-tech': 'agent', 'sheets-excel': 'sheet', 'fix-it': 'wrench', marketing: 'search', 'earn-online': 'coins', business: 'chart', startups: 'bulb', security: 'shield', ecommerce: 'bag' };
export function iconFor(p) {
  if (p.icon) { if (!ICONS[p.icon]) throw new Error(`${p.slug}: unknown icon "${p.icon}"`); return p.icon; }
  const t = `${p.slug.replace(/-/g, ' ')} ${p.title}`.toLowerCase();
  for (const [re, name] of RULES) if (re.test(t)) return name;
  return BY_SECTION[p.section] || 'spark';
}
export const sectionIcon = slug => BY_SECTION[slug] || 'spark';
export const icon = name => `<svg class="art" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
