import webc from '@11ty/eleventy-plugin-webc';

import assetPipeline from './11ty/plugins/asset-pipeline.js';
import minify from './11ty/plugins/html-minify.js';
import yaml from './11ty/plugins/yaml.js';
import filters from './11ty/filters.js';

import languages from './sites/_data/languages.js';

export const isDev = process.env.ELEVENTY_RUN_MODE !== 'build';

/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
export default async function (eleventyConfig) {
  // Plugins
  eleventyConfig.addPlugin(webc, { components: ['sites/_theme/webc/**/*.webc', '11ty/webc/**/*.webc'] });
  eleventyConfig.addPlugin(assetPipeline);
  eleventyConfig.addPlugin(minify);
  eleventyConfig.addPlugin(yaml);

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
