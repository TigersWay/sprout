import { parse } from 'yaml';

export default async (eleventyConfig) => {
  eleventyConfig.addDataExtension('yaml,yml', (contents) => parse(contents));
};
