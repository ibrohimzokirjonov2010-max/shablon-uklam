/** Dental icons with volume, drawn for the Denta clinic. The picture is chosen by a word in the name of the service. */
const T = 'M48 21c-7-6-18-9-26-4-9 5-11 16-8 27 2 8 5 13 6 21 1 10 3 21 9 21 7 0 6-10 8-19 1-6 4-10 11-10s10 4 11 10c2 9 1 19 8 19 6 0 8-11 9-21 1-8 4-13 6-21 3-11 1-22-8-27-8-5-19-2-26 4z';
const CROWN = 'M48 17c-7-5-18-8-26-3-9 5-11 15-8 25 1 5 3 9 4 12 9 5 51 5 60 0 1-3 3-7 4-12 3-10 1-20-8-25-8-5-19-2-26 3z';


/** Gradients and masks the icons use; stands once on the page. */
export const TOOTH_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="si-en" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#eef3f6"/><stop offset="1" stop-color="#b4c6d1"/></linearGradient>
  <linearGradient id="si-ye" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fbeebb"/><stop offset=".6" stop-color="#ecd183"/><stop offset="1" stop-color="#c39d47"/></linearGradient>
  <linearGradient id="si-gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0be"/><stop offset=".4" stop-color="#e9bd57"/><stop offset=".7" stop-color="#c78f2b"/><stop offset="1" stop-color="#f0cd77"/></linearGradient>
  <linearGradient id="si-mt" x1="0" x2="1"><stop offset="0" stop-color="#7f919c"/><stop offset=".3" stop-color="#f6fafc"/><stop offset=".6" stop-color="#a9b8c1"/><stop offset="1" stop-color="#5f717c"/></linearGradient>
  <linearGradient id="si-gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a9a2"/><stop offset="1" stop-color="#d4635d"/></linearGradient>
  <linearGradient id="si-bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6e0f5"/><stop offset="1" stop-color="#2f8fbb"/></linearGradient>
  <radialGradient id="si-gl" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#cfe3ec"/><stop offset="1" stop-color="#86a7b6"/></radialGradient>
  <radialGradient id="si-sh"><stop offset="0" stop-color="#0f2e2f" stop-opacity=".3"/><stop offset="1" stop-color="#0f2e2f" stop-opacity="0"/></radialGradient>
  <filter id="si-b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <clipPath id="si-ct"><path d="${T}"/></clipPath><clipPath id="si-cc"><path d="${CROWN}"/></clipPath><clipPath id="si-r"><path d="M48 0h48v96H48z"/></clipPath>
</defs></svg>`;


const shadow = (y = 88, r = 28) => `<ellipse cx="48" cy="${y}" rx="${r}" ry="5" fill="url(#si-sh)"/>`;
/** Volume over a shape: a shadow on the right edge, a gleam on the left, the hollow of the biting side. */
const shine = (clip: string) => `<g clip-path="url(#${clip})"><path d="M84 8c4 22-3 34-9 48-3 10-4 22-8 34h24V8z" fill="#5f7f90" opacity=".32" filter="url(#si-b)"/><path d="M33 23c5 5 10 6 15 5 5 1 10 0 15-5" fill="none" stroke="#8fa7b5" stroke-width="3" opacity=".45" filter="url(#si-b)"/><path d="M22 24c-5 6-4 16-1 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" filter="url(#si-b)"/><path d="M23 25c-3 4-3 10-2 15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
const tooth = (fill = 'en') => `<path d="${T}" fill="url(#si-${fill})"/>${shine('si-ct')}`;
const spark = (x: number, y: number, r: number) => `<path d="M${x} ${y - r}q${r * .15} ${r * .85} ${r} ${r}q${-r * .85} ${r * .15} ${-r} ${r}q${-r * .15} ${-r * .85} ${-r} ${-r}q${r * .85} ${-r * .15} ${r} ${-r}z" fill="#fff" stroke="#6fbad6" stroke-width="1"/>`;
const at = (s: number, x: number, y: number, body: string) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const screw = `<path d="M40 50h16l-2 30c-1 5-3 8-6 8s-5-3-6-8z" fill="url(#si-mt)"/>${[56, 62, 68, 74, 80].map((y, i) => `<path d="M${37.5 + i * .9} ${y + 2.6}L${58.500 - i * .9} ${y - 1}" stroke="#5b6d78" stroke-width="2.600" stroke-linecap="round"/><path d="M${38 + i * .9} ${y + 1}L${58 - i * .9} ${y - 2.6}" stroke="#fff" stroke-width="1.100" stroke-linecap="round"/>`).join('')}`;

const art: Record<string, string> = {
  consult: shadow() + at(.86, 0, 8, tooth()) + `<path d="M66 62 84 86" stroke="#4f626d" stroke-width="6.500" stroke-linecap="round"/><path d="M66 62 84 86" stroke="url(#si-mt)" stroke-width="4.500" stroke-linecap="round"/><circle cx="58" cy="50" r="17" fill="url(#si-mt)"/><circle cx="58" cy="50" r="13.500" fill="url(#si-gl)"/><path d="M50 47c2-5 6-7 10-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  filling: shadow() + tooth() + `<path d="M35 27c4-3 8 1 13 1s9-4 13-1c5 3 4 9 0 12-3 3-7 1-13 1s-10 2-13-1c-4-3-5-9 0-12z" fill="url(#si-bl)"/><path d="M37 30c3-1 6 1 10 1" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".85"/>`,
  canal: shadow() + tooth() + `<path d="M37 40c3-6 19-6 22 0 3 5 7 10 7 18 0 7 0 13 1 19-5-6-5-13-7-19-2-5-6-8-12-8s-10 3-12 8c-2 6-2 13-7 19 1-6 1-12 1-19 0-8 4-13 7-18z" fill="url(#si-gm)"/><path d="M40 41c3-3 8-3 12-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
  hygiene: shadow() + at(.84, 0, 12, tooth()) + `<g transform="rotate(38 62 34)"><rect x="57" y="30" width="11" height="60" rx="5.500" fill="url(#si-bl)"/><rect x="56" y="4" width="13" height="30" rx="5" fill="url(#si-bl)"/>${[7, 12, 17, 22, 27].map(y => `<rect x="44" y="${y}" width="13" height="3.600" rx="1.500" fill="${y % 2 ? '#fff' : '#d7eef7'}" stroke="#8dbdd0" stroke-width=".5"/>`).join('')}<path d="M60 9v72" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>` + spark(20, 14, 8),
  white: shadow() + tooth('ye') + `<g clip-path="url(#si-r)">${tooth()}</g><path d="M48 21v36" stroke="#fff" stroke-width="1.600"/>` + spark(80, 15, 10) + spark(88, 34, 5),
  braces: shadow(82, 38) + '<g transform="translate(4 5) scale(.9)">' + [[-8, 16], [22, 11], [50, 16]].map(([x, y]) => at(.72, x - 6, y, `<path d="${T}" fill="url(#si-en)"/>${shine('si-ct')}`)).reverse().join('') + `<path d="M4 41q44-9 88 0" fill="none" stroke="#4f626d" stroke-width="3.400"/><path d="M4 40.300q44-9 88 0" fill="none" stroke="#f3f8fa" stroke-width="1.300"/>${[[21, 34], [51, 31], [79, 34]].map(([x, y]) => `<rect x="${x - 7.500}" y="${y}" width="14" height="14" rx="3" fill="url(#si-mt)" stroke="#566974" stroke-width=".8"/><path d="M${x - 7.500} ${y + 7}h14" stroke="#4f626d" stroke-width="2.200"/>`).join('')}` + '</g>',
  implant: shadow(90, 18) + screw + `<path d="M42 44h12l2 9H40z" fill="url(#si-gd)"/>` + at(.82, 8.600, 2, `<path d="${CROWN}" fill="url(#si-en)"/>${shine('si-cc')}`),
  veneer: shadow() + at(.88, -4, 9, tooth('ye')) + `<g transform="translate(24 -1) rotate(7 48 40) scale(.84)"><path d="${CROWN}" fill="#3f6f86" opacity=".28" transform="translate(-4 4)" filter="url(#si-b)"/><path d="${CROWN}" fill="url(#si-en)" stroke="#fff" stroke-width="1.500"/>${shine('si-cc')}</g>`,
  crown: shadow() + `<path d="${T}" fill="url(#si-en)"/>${shine('si-ct')}<path d="${CROWN}" fill="url(#si-gd)"/>${shine('si-cc')}<path d="M18 51c9 5 51 5 60 0" fill="none" stroke="#9b6c1b" stroke-width="1.600" opacity=".7"/>`,
  extract: `<path d="M4 66c12-7 20-6 26-1 5 5 8 9 18 9s13-4 18-9c6-5 14-6 26 1v16c0 5-3 8-8 8H12c-5 0-8-3-8-8z" fill="url(#si-gm)"/><path d="M10 68c8-4 14-3 18 1" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".6"/>` + at(.74, 12.500, 0, tooth()) + `<path d="M86 42V18m-7 7 7-8 7 8" fill="none" stroke="#2f8fbb" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`,
  kids: shadow() + tooth() + `<circle cx="37" cy="37" r="3.600" fill="#17383a"/><circle cx="59" cy="37" r="3.600" fill="#17383a"/><circle cx="38.200" cy="35.800" r="1.200" fill="#fff"/><circle cx="60.200" cy="35.800" r="1.200" fill="#fff"/><path d="M40 45c4 6 12 6 16 0" fill="none" stroke="#17383a" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="45" r="4.500" fill="#f7a9a2" opacity=".8"/><circle cx="66" cy="45" r="4.500" fill="#f7a9a2" opacity=".8"/>`,
  tooth: shadow() + tooth()
};
const RULES: [RegExp, string][] = [[/konsult|ko.?rik|maslahat|tekshir/i, "consult"], [/bola/i, "kids"], [/kanal|ildiz/i, "canal"], [/gigiyen|tozala|tosh/i, "hygiene"], [/oqart/i, "white"], [/breket|elayner|ortodont/i, "braces"], [/implant/i, "implant"], [/vinir/i, "veneer"], [/koronka|toj|protez/i, "crown"], [/olib|olish|jarroh|sug.?ur/i, "extract"], [/plomb|davola|karies|kariyes/i, "filling"]];
export const toothIcon = (name: string) => art[RULES.find(([test]) => test.test(name))?.[1] ?? "tooth"];
