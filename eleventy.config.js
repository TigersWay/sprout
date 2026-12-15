import webc from '@11ty/eleventy-plugin-webc';
import colors from 'yoctocolors';

import cdnCgiImage from 'cdn-cgi-image-dev/eleventy';
import assetPipeline from './11ty/plugins/asset-pipeline.js';
import minify from './11ty/plugins/html-minify.js';
import yaml from './11ty/plugins/yaml.js';
import filters from './11ty/filters.js';

import { imgSize } from '@mdit/plugin-img-size';
import { attrs } from '@mdit/plugin-attrs';

import languages from './sites/_data/languages.js';

export const isDev = process.env.ELEVENTY_RUN_MODE !== 'build';

/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
export default async function (eleventyConfig) {
  // Plugins
  eleventyConfig.addPlugin(cdnCgiImage, { roots: ['sites'] });
  eleventyConfig.addPlugin(webc, { components: ['sites/_theme/webc/**/*.webc', '11ty/webc/**/*.webc'] });
  eleventyConfig.addPlugin(assetPipeline);
  eleventyConfig.addPlugin(minify);
  eleventyConfig.addPlugin(yaml);

  // Markdown plugins
  eleventyConfig.amendLibrary('md', (mdLib) => mdLib.use(imgSize).use(attrs));

  // Filters
  eleventyConfig.addFilter('dateOnly', filters.dateOnly);
  eleventyConfig.addFilter('rfc822', filters.rfc822);
  eleventyConfig.addFilter('absoluteUrls', filters.absoluteUrls);

  // Static resources
  eleventyConfig.addPassthroughCopy({ 'sites/_theme/static': '.' });
  eleventyConfig.addPassthroughCopy('sites/images');
  if (isDev) eleventyConfig.setServerPassthroughCopyBehavior('passthrough');

  // Data
  eleventyConfig.addGlobalData('defaultLanguage', languages[0]);
  eleventyConfig.addGlobalData('isDev', isDev);

  // Collections
  for (const language of languages) {
    eleventyConfig.addCollection(`docs-${language}`, (collectionApi) =>
      collectionApi.getFilteredByTags(language, 'docs').sort((a, b) => a.data.order - b.data.order)
    );
    eleventyConfig.addCollection(`blog-${language}`, (collectionApi) =>
      collectionApi.getFilteredByTags(language, 'blog').sort((a, b) => b.date - a.date)
    );
  }
  // Sitemap: one <url> per page, each listing all the language versions of that page (hreflang).
  // Translations are matched by path: /en/docs/devices/ ⇄ /fr/docs/devices/ ⇄ /es/docs/devices/
  eleventyConfig.addCollection('sitemap', (collectionApi) => {
    const pages = new Map(); // '/docs/devices/' → [{ lang, url, lastmod }, …]
    const add = (lang, url, lastmod) => {
      const path = url.slice(lang.length + 1); // '/fr/docs/devices/' → '/docs/devices/'
      pages.set(path, [...(pages.get(path) ?? []), { lang, url, lastmod }]);
    };

    for (const lang of languages) add(lang, `/${lang}/`); // homepages are excluded from collections
    for (const { url, date, data } of collectionApi.getAll()) {
      // lastmod only where the date is a real one (blog front-matter), not a file date
      if (languages.includes(data.lang)) add(data.lang, url, data.tags?.includes('blog') ? date : undefined);
    }

    return [...pages.values()].flatMap((versions) => {
      versions.sort((a, b) => languages.indexOf(a.lang) - languages.indexOf(b.lang));
      const fallback = versions.find((v) => v.lang === languages[0]) ?? versions[0];
      const alternates = [...versions.map(({ lang, url }) => ({ lang, url })), { lang: 'x-default', url: fallback.url }];
      return versions.map(({ url, lastmod }) => ({ url, lastmod, alternates }));
    });
  });

  // Dev server: `logLevel: 'silent'` mutes the per-file chatter (Tailwind/esbuild rewrite assets on every edit),
  // but it also mutes the "Server at ..." line. `messageOnStart` is still called when silent (only its return
  // value goes through the muted logger), so we print the URL ourselves: once, with the real port.
  if (isDev) {
    eleventyConfig.setServerOptions({
      logLevel: 'silent',
      messageOnStart: ({ localhostUrl }) => {
        console.log(`\n  ${colors.green('➜')}  Local: ${colors.cyan(localhostUrl)}\n`);
      }
    });
  }
}

export const config = {
  templateFormats: ['md', 'njk'],
  markdownTemplateEngine: 'njk',

  dir: {
    input: 'sites',
    includes: `_theme/layouts`,
    output: 'public'
  }
};
