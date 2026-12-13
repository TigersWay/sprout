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

  // eleventyConfig.setServerOptions({ logLevel: 'silent' }); // Turns off all node console output (Dev Server v3.0.0-alpha.18)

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
