// src/index.src.html → index.html: three.js ve yazı tiplerini tek dosyaya gömer.
// Kullanım: npm install && npm run build
import fs from 'node:fs';
import * as esbuild from 'esbuild';

let html = fs.readFileSync('src/index.src.html', 'utf8');
const m = html.match(/<script type="module">([\s\S]*?)<\/script>/);
const r = await esbuild.build({
  stdin: { contents: m[1], resolveDir: process.cwd(), loader: 'js' },
  bundle: true, minify: true, format: 'esm', write: false, target: 'es2020', legalComments: 'none', charset: 'utf8'
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215';
const EXT = 'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0';
const CG = 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-';
const MR = 'node_modules/@fontsource-variable/manrope/files/manrope-';
const face = (fam, file, weight, style, range) =>
  `@font-face{font-family:"${fam}";font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(file).toString('base64')}) format("woff2");unicode-range:${range}}`;
const fonts = [];
for (const [sub, range] of [['latin', LATIN], ['latin-ext', EXT]]) {
  fonts.push(face('Cormorant Garamond', `${CG}${sub}-600-normal.woff2`, '500 600', 'normal', range));
  fonts.push(face('Cormorant Garamond', `${CG}${sub}-700-normal.woff2`, '700', 'normal', range));
  fonts.push(face('Cormorant Garamond', `${CG}${sub}-500-italic.woff2`, '500', 'italic', range));
  fonts.push(face('Manrope', `${MR}${sub}-wght-normal.woff2`, '200 800', 'normal', range));
}
html = html.replace(/<script type="importmap">[\s\S]*?<\/script>\n?/, '')
  .replace(/<link [^>]*fonts\.(googleapis|gstatic)[^>]*>\n?/g, '')
  .replace('<style>', () => '<style>\n/* Cormorant Garamond ve Manrope: SIL Open Font License 1.1 */\n' + fonts.join('\n') + '\n')
  .replace(m[0], () => '<script type="module">\n/* three.js r170, MIT lisansı, © three.js authors */\n' + js + '</script>');
fs.writeFileSync('index.html', html);
const ext = html.match(/(?:src|href)="https?:[^"]+"|from"https?:[^"]+"|url\(https?:[^)]+\)/g);
if (ext) throw new Error('Dış bağlantı kaldı: ' + ext.join(', '));
console.log(`index.html ${(html.length / 1024) | 0} KB, dış dosya yok`);
