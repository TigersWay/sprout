import languages from './languages.js';

const messages = {
  en: {
    title: 'This page has wilted',
    text: 'Even our Sensor Sticks can’t find it. The link is broken, or the page has moved.',
    home: 'Back to the homepage'
  },
  es: {
    title: 'Esta página se ha marchitado',
    text: 'Ni siquiera nuestros Sensor Sticks la encuentran. El enlace está roto o la página ha cambiado de sitio.',
    home: 'Volver al inicio'
  },
  fr: {
    title: 'Cette page a fané',
    text: 'Même nos Sensor Sticks ne la trouvent pas. Le lien est cassé, ou la page a déménagé.',
    home: 'Retour à l’accueil'
  }
};

// One 404 per language (/en/404.html, …) plus /404.html (default language) for URLs outside any language folder.
// With `not_found_handling: "404-page"`, Cloudflare serves the nearest 404.html going up the URL path.
export default [
  ...languages.map((lang) => ({ lang, permalink: `/${lang}/404.html`, ...messages[lang] })),
  { lang: languages[0], permalink: '/404.html', ...messages[languages[0]] }
];
