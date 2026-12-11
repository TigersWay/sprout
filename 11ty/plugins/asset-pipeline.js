import tailwindcss from '@tailwindcss/postcss';
import postcss from 'postcss';
import esbuild from 'esbuild';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const pruneUnusedVars = () => ({
  postcssPlugin: 'prune-unused-vars',
  OnceExit(root) {
    const usedVars = new Set();
    // 1. Collect all var(--foo) references across values
    root.walkDecls((decl) => {
      for (const match of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) usedVars.add(match[1]);
    });
    // 2. Remove unreferenced custom property definitions
    root.walkDecls(/^--/, (decl) => {
      if (!usedVars.has(decl.prop)) decl.remove();
    });
  }
});
pruneUnusedVars.postcss = true;

let postcssPlugins = [tailwindcss(), pruneUnusedVars()];

const tailwindPostcssPlugin = {
  name: 'tailwind-postcss',
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async (args) => {
      const rawCss = await readFile(args.path, 'utf8');
      const result = await postcss(postcssPlugins).process(rawCss, { from: args.path });
      return {
        contents: result.css,
        loader: 'css'
      };
    });
  }
};

export default async (eleventyConfig, { jsFile = '_theme/scripts.js', cssFile = '_theme/styles.css', outDir = 'assets' } = {}) => {
  const isDev = process.env.ELEVENTY_RUN_MODE !== 'build';
  const { input: inputDir, output: outputDir } = eleventyConfig.directories;

  const names = isDev ? `${outDir}/[name]` : `${outDir}/[name]-[hash]`;

  const buildAssets = async () => {
    const result = await esbuild.build({
      entryPoints: [`${inputDir}${jsFile}`, `${inputDir}${cssFile}`],
      outdir: outputDir,
      target: 'es2020',
      plugins: [tailwindPostcssPlugin],
      external: ['/images/*'],
      bundle: true,
      minify: !isDev,
      legalComments: 'none',
      entryNames: names,
      assetNames: names, // fonts, images found in the  CSS
      loader: { '.woff2': 'file' },
      metafile: true
    });
    const assets = {};
    for (const [file, out] of Object.entries(result.metafile.outputs)) {
      const source = out.entryPoint || Object.keys(out.inputs)[0];
      if (source) assets[path.basename(source)] = '/' + path.relative(outputDir, file).split(path.sep).join('/');
    }
    return assets;
  };

  const assets = await buildAssets();
  eleventyConfig.addGlobalData('assets', assets);

  if (isDev) {
    eleventyConfig.addWatchTarget(`${inputDir}${jsFile}`);
    eleventyConfig.addWatchTarget(`${inputDir}${cssFile}`);
    eleventyConfig.setServerOptions({ watch: [`${outputDir}${outDir}/**`] });

    let first = true;
    eleventyConfig.on('eleventy.before', async () => {
      if (first) return void (first = false);
      await buildAssets();
    });
  }
};
