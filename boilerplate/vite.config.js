var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { defineConfig, loadEnv } from 'vite';
import eslint from 'vite-plugin-eslint2';
import svgr from 'vite-plugin-svgr';
import react from '@vitejs/plugin-react';
import path from 'path';
var MF_NAME = 'prototype-mf';
export default defineConfig(function (_a) {
    var mode = _a.mode;
    var env = loadEnv(mode, process.cwd(), 'REACT_APP_');
    var graphqlUrlRaw = env.REACT_APP_GRAPHQL_URL;
    var graphqlUrl = graphqlUrlRaw ? new URL(graphqlUrlRaw) : null;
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
                    assetFileNames: function () { return 'static/[ext]/[name].[ext]'; }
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
            proxy: __assign({ '/api': { target: 'http://localhost:3001', changeOrigin: true } }, (graphqlUrl && {
                '/graphql-proxy': {
                    target: graphqlUrl.origin,
                    changeOrigin: true,
                    rewrite: function () { return graphqlUrl.pathname; }
                }
            }))
        }
    };
});
