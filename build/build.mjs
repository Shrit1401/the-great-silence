import * as esbuild from 'esbuild';
await esbuild.build({ entryPoints: [process.env.SRC || '../src/main.js'], bundle: true, minify: true, format: 'esm', outfile: process.env.OUT || '../game.js', nodePaths: ['./node_modules'], loader: { '.json': 'json' }, logLevel: 'info', legalComments: 'none' });
