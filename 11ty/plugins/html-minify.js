import { minify } from 'html-minifier';

export default async (eleventyConfig) => {
  // Transforms only when building / production
  if (process.env.ELEVENTY_RUN_MODE == 'build') {
    // Minify HTML output
    eleventyConfig.addTransform('html-minify', async (content, outputPath) => {
      if (!outputPath?.endsWith('.html')) return content;

      return minify(content, {
        preset: 'comprehensive',
        removeOptionalTags: false,
        removeRedundantAttributes: false,
        removeComments: false,
        minifySVG: false
      });
    });
    // Strip empty bundles
    eleventyConfig.addTransform('strip-empty-bundles', (content, outputPath) => {
      if (!outputPath?.endsWith('.html')) return content;

      return content.replace(/<script(?![^>]*\bsrc=)[^>]*>\s*<\/script>/gi, '').replace(/<style\b[^>]*>\s*<\/style>/gi, '');
    });
  }
};
