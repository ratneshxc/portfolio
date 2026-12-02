import { posthogConfig } from '../src/lib/posthog-config';
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { profile } from '../src/content/portfolio';
import { makeTranslator } from '../src/i18n/config';
import { localeCodes, locales } from '../src/i18n/locales';
import type { Locale } from '../src/i18n/locales';

const env = loadEnv('production', process.cwd(), '');
const base = env.BASE_URL || '/';
const auditOrigin = env.PORTFOLIO_AUDIT_ORIGIN;
const origin =
  env.VITE_SITE_URL || (auditOrigin === 'http://127.0.0.1:4175' ? auditOrigin : undefined);
const publicUrl = (path: string) => (origin ? new URL(path, origin).href : path);
const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const canonical = (locale?: Locale) => publicUrl(base + (locale ? locale + '/' : ''));
const alternates = [...localeCodes, 'x-default' as const]
  .map(
    (code) =>
      '<link rel="alternate" hreflang="' +
      code +
      '" href="' +
      escape(canonical(code === 'x-default' ? undefined : code)) +
      '">',
  )
  .join('');
const root = await readFile('dist/index.html', 'utf8');
const assets = await readdir('dist/assets');

function preloadFont(prefix: string) {
  const font = assets.find((file) => file.startsWith(prefix) && file.endsWith('.woff2'));
  return font
    ? '<link rel="preload" as="font" type="font/woff2" crossorigin href="' +
        escape(base + 'assets/' + font) +
        '">'
    : '';
}

function addCsp(html: string) {
  const hashes = Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))
    .filter(([, attributes]) => !/\bsrc=/.test(attributes ?? ''))
    .map(
      ([, , code]) =>
        "'sha256-" +
        createHash('sha256')
          .update(code ?? '')
          .digest('base64') +
        "'",
    );
  const endpoint = env.VITE_ANALYTICS_ENDPOINT;
  const analyticsOrigin =
    endpoint && endpoint.startsWith('https://') ? ' ' + new URL(endpoint).origin : '';
  const posthog = posthogConfig(env.VITE_POSTHOG_PROJECT_TOKEN, env.VITE_POSTHOG_HOST);
  const policy =
    "default-src 'self'; script-src 'self' " +
    hashes.join(' ') +
    (posthog ? ' ' + posthog.assets + ' ' + posthog.api + "; worker-src 'self' blob:" : '') +
    "; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'" +
    (posthog ? ' ' + posthog.api + ' ' + posthog.assets : analyticsOrigin) +
    "; base-uri 'none'; form-action 'self'; object-src 'none'";
  return html.replace(
    /(<meta charset="UTF-8">)/i,
    '$1<meta http-equiv="Content-Security-Policy" content="' + policy + '">',
  );
}

await writeFile(
  'dist/index.html',
  addCsp(
    root.replace(
      '</head>',
      '<link rel="canonical" href="' + escape(canonical()) + '">' + alternates + '</head>',
    ),
  ),
);
for (const locale of localeCodes) {
  const file = 'dist/' + locale + '/index.html';
  const t = makeTranslator(locale);
  const title = profile.name + ' · ' + t('role');
  const description = t('summary') + ' ' + t('summaryDetails');
  const image = publicUrl(base + 'og/' + locale + '.png');
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: t('role'),
    url: canonical(locale),
    address: { '@type': 'PostalAddress', addressLocality: profile.city },
    sameAs: [profile.linkedin, env.VITE_GITHUB_PROFILE || profile.github],
  };
  const structured = JSON.stringify(person).replaceAll('<', '\\u003c');
  const meta = [
    '<meta name="description" content="' + escape(description) + '">',
    '<link rel="canonical" href="' + escape(canonical(locale)) + '">',
    alternates,
    preloadFont('inter-latin-wght-normal-'),
    ...(locale === 'ar'
      ? [
          preloadFont('ibm-plex-sans-arabic-arabic-400-normal-'),
          preloadFont('ibm-plex-sans-arabic-arabic-700-normal-'),
        ]
      : [preloadFont('space-grotesk-latin-wght-normal-')]),
    ...Object.entries({
      title,
      description,
      url: canonical(locale),
      image,
      type: 'profile',
      locale: { en: 'en_IN', fr: 'fr_FR', ar: 'ar_SA' }[locale],
    }).map(([key, value]) => '<meta property="og:' + key + '" content="' + escape(value) + '">'),
    '<meta name="twitter:card" content="summary_large_image">',
    ...Object.entries({ title, description, image }).map(
      ([key, value]) => '<meta name="twitter:' + key + '" content="' + escape(value) + '">',
    ),
    '<script type="application/ld+json">' + structured + '</script>',
  ].join('\n');
  const html = (await readFile(file, 'utf8'))
    .replace(
      '<html lang="en" dir="ltr">',
      '<html lang="' + locale + '" dir="' + locales[locale].dir + '">',
    )
    .replace(/<title>[^<]*<\/title>/, '<title>' + escape(title) + '</title>')
    .replace('</head>', meta + '</head>');
  await writeFile(file, addCsp(html));
}
const recovery = localeCodes
  .map((locale) => {
    const t = makeTranslator(locale);
    return (
      '<section data-recovery="' +
      locale +
      '" lang="' +
      locale +
      '" dir="' +
      locales[locale].dir +
      '"' +
      (locale === 'en' ? '' : ' hidden') +
      '><h1>' +
      escape(t('missingTitle')) +
      '</h1><p>' +
      escape(t('missingBody')) +
      '</p></section>'
    );
  })
  .join('');
const links = localeCodes
  .map(
    (code) =>
      '<a href="' +
      escape(base + code + '/') +
      '" lang="' +
      code +
      '">' +
      locales[code].name +
      '</a>',
  )
  .join('');
const recoveryScript =
  'var base=' +
  JSON.stringify(base) +
  ";var code=location.pathname.slice(base.length).split('/')[0];if(['fr','ar'].includes(code)){document.documentElement.lang=code;document.documentElement.dir=code==='ar'?'rtl':'ltr';document.querySelector('[data-recovery=en]').hidden=true;document.querySelector('[data-recovery='+code+']').hidden=false}else if(code!=='en'&&code){location.replace(base+'en/'+location.search+location.hash)}";
const recoveryPage = root
  .replace(/<script type="module"[^>]*><\/script>/g, '')
  .replace(
    /<body>[\s\S]*<\/body>/,
    '<body><main class="container recovery">' +
      recovery +
      '<nav>' +
      links +
      '</nav></main><script>' +
      recoveryScript +
      '</script></body>',
  );
await writeFile('dist/404.html', addCsp(recoveryPage));
const sitemap = localeCodes
  .map(
    (locale) =>
      '<url><loc>' +
      escape(canonical(locale)) +
      '</loc>' +
      [...localeCodes, 'x-default' as const]
        .map(
          (code) =>
            '<xhtml:link rel="alternate" hreflang="' +
            code +
            '" href="' +
            escape(canonical(code === 'x-default' ? undefined : code)) +
            '"/>',
        )
        .join('') +
      '</url>',
  )
  .join('');
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    sitemap +
    '</urlset>',
);
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n' +
    (origin ? 'Sitemap: ' + publicUrl(base + 'sitemap.xml') + '\n' : ''),
);
await writeFile('dist/.nojekyll', '');
