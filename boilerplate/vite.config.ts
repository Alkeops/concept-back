import { defineConfig, loadEnv } from 'vite';
import eslint from 'vite-plugin-eslint2';
import svgr from 'vite-plugin-svgr';
import react from '@vitejs/plugin-react';
import path from 'path';

const MF_NAME = 'prototype-mf';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_');
  const graphqlUrlRaw = env.REACT_APP_GRAPHQL_URL;
  const graphqlUrl = graphqlUrlRaw ? new URL(graphqlUrlRaw) : null;

  return {
    envPrefix: 'REACT_APP_',
    build: {
      target: 'esnext',
      commonjsOptions: { transformMixedEsModules: true },
      outDir: 'build',
      chunkSizeWarningLimit: 1024,
      rollupOptions: {
        output: {
          format: 'iife',
          entryFileNames: 'static/js/bundle.js',
          assetFileNames: () => 'static/[ext]/[name].[ext]'
        }
      }
    },
    plugins: [
      react({
        babel: {
          plugins: [
            ['@quickbaseoss/babel-plugin-styled-components-css-namespace', { cssNamespace: '&&&' }],
            ['babel-plugin-styled-components', { displayName: false, fileName: false, namespace: MF_NAME }]
          ]
        }
      }),
      svgr(),
      // @ts-expect-error fix exists
      eslint({ fix: true })
    ],
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') }
    },
    server: {
      proxy: {
        '/api': { target: 'http://localhost:3001', changeOrigin: true },
        ...(graphqlUrl && {
          '/graphql-proxy': {
            target: graphqlUrl.origin,
            changeOrigin: true,
            rewrite: () => graphqlUrl.pathname
          }
        })
      }
    }
  };
});
