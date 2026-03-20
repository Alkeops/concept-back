import { createGlobalStyle, css } from 'styled-components';
import { isProduction, MF_NAME } from './shared/base.constants';
import { additionalCssConfigs } from 'turbo-wms-antd-config';

const body = css`
  @font-face {
    font-family: 'PP Object Sans';
    src: url('/PPObjectSans-Variable.ttf') format('truetype');
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
  }
  body {
    font-family: 'PP Object Sans', sans-serif !important;
  }
  * {
    font-family: 'PP Object Sans', sans-serif !important;
  }
`;

const cssVars = css`
  :root {
    // Neutrals - Figma Design System
    --neutral-black: #000000;
    --neutral-white: #ffffff;
    --neutral-10: #f7f8f9;
    --neutral-20: #eceff3;
    --neutral-30: #d6d9df;
    --neutral-40: #c8cdd5;
    --neutral-50: #919aaa;
    --neutral-60: #758195;
    --neutral-70: #5e6777;
    --neutral-80: #464d59;
    --neutral-90: #2f343c;
    --neutral-100: #171a1e;

    // Olive Green - Figma Design System
    --olive-green-10: #e1f7e7;
    --olive-green-20: #c4f0cf;
    --olive-green-30: #89e19f;
    --olive-green-40: #4ed16f;
    --olive-green-50: #34c85a;
    --olive-green-60: #2caa4c;
    --olive-green-70: #258e3f;
    --olive-green-80: #1d7232;
    --olive-green-90: #165526;
    --olive-green-100: #0b2b13;

    // Yellow - Figma Design System
    --yellow-10: #fdfae3;
    --yellow-20: #fbf2b7;
    --yellow-30: #f9eb8f;
    --yellow-40: #f7e36b;
    --yellow-50: #fbdc25;
    --yellow-60: #d7bd3f;
    --yellow-70: #9c892b;
    --yellow-80: #625618;
    --yellow-90: #272206;
    --yellow-100: #141102;

    // Orange - Figma Design System
    --orange-10: #fcf0df;
    --orange-20: #ffd8ac;
    --orange-30: #ffbb6d;
    --orange-40: #ffa640;
    --orange-50: #fe8f10;
    --orange-60: #da7400;
    --orange-70: #ae5d00;
    --orange-80: #7a4100;
    --orange-90: #432400;
    --orange-100: #241603;

    // Red - Figma Design System
    --red-10: #ffe3e3;
    --red-20: #ffc7c7;
    --red-30: #ff9797;
    --red-40: #ff7171;
    --red-50: #ff4242;
    --red-60: #c43333;
    --red-70: #8c2424;
    --red-80: #661a1a;
    --red-90: #401010;
    --red-100: #260a0a;

    // Teal - Figma Design System
    --teal-10: #dff4f3;
    --teal-20: #bfe8e6;
    --teal-30: #89d5d1;
    --teal-40: #5ec5c0;
    --teal-50: #28b2ab;
    --teal-60: #1f8984;
    --teal-70: #16625e;
    --teal-80: #104744;
    --teal-90: #0a2c2b;
    --teal-100: #061b1a;

    // Blue - Figma Design System
    --blue-10: #eff6fe;
    --blue-20: #bdd8fb;
    --blue-30: #8dbbf9;
    --blue-40: #478cf7;
    --blue-50: #007aff;
    --blue-60: #2c68d4;
    --blue-70: #1f4e9e;
    --blue-80: #133469;
    --blue-90: #061935;
    --blue-100: #020911;

    // Indigo - Figma Design System
    --indigo-10: #e8e9fa;
    --indigo-20: #d0d2f5;
    --indigo-30: #a8aceb;
    --indigo-40: #898ee4;
    --indigo-50: #6168db;
    --indigo-60: #4b50a9;
    --indigo-70: #353978;
    --indigo-80: #272a58;
    --indigo-90: #181a37;
    --indigo-100: #0f1021;

    // Purple - Figma Design System
    --purple-10: #e8e2fb;
    --purple-20: #d1c5f7;
    --purple-30: #aa95ef;
    --purple-40: #8b6ee9;
    --purple-50: #643de2;
    --purple-60: #4d2fae;
    --purple-70: #37227c;
    --purple-80: #28185a;
    --purple-90: #190f38;
    --purple-100: #0f0922;

    // Magenta - Figma Design System
    --magenta-10: #ffe5f0;
    --magenta-20: #ffcce1;
    --magenta-30: #ffa0c8;
    --magenta-40: #ff7db3;
    --magenta-50: #ff529a;
    --magenta-60: #c43f77;
    --magenta-70: #8c2d55;
    --magenta-80: #66213e;
    --magenta-90: #401426;
    --magenta-100: #260c17;

    // Green - Figma Design System
    --green-10: #dff9ed;
    --green-30: #a0eec8;
    --green-60: #00a86c;
    --green-70: #177749;
    --green-90: #083410;

    // Brand Colors - Figma Design System
    --rappi-neon: #ff441f;

    // RGB versions for opacity support
    --neutral-50-rgb: #{hexToRGB(#919aaa)};
    --neutral-white-rgb: #{hexToRGB(#ffffff)};
    --neutral-black-rgb: #{hexToRGB(#000000)};

    // Semantic Tokens - Ink
    --ink-strong: var(--neutral-black);
    --ink-standard: var(--neutral-80);
    --ink-weak: var(--neutral-50);
    --ink-disabled: rgba(var(--neutral-50-rgb), 0.8);
    --ink-inverse: var(--neutral-white);
    --ink-inverse-on: var(--neutral-white);
    --ink-accent: var(--olive-green-80);
    --ink-positive: var(--olive-green-60);
    --ink-warning: var(--orange-60);
    --ink-error: var(--red-60);
    --ink-recommendation: var(--blue-50);

    // Semantic Tokens - Background
    --background-standard: var(--neutral-white);
    --background-weak: var(--neutral-20);
    --background-mild: var(--neutral-10);
    --background-on-top: var(--neutral-white);
    --background-inverse: var(--neutral-black);
    --background-inverse-on: var(--neutral-black);
    --background-disabled: var(--neutral-20);
    --background-accent: var(--olive-green-80);
    --background-accent-weak: var(--green-10);
    --background-positive: var(--olive-green-50);
    --background-positive-weak: var(--green-10);
    --background-warning: var(--orange-60);
    --background-warning-weak: var(--orange-10);
    --background-error: var(--red-60);
    --background-error-weak: var(--red-10);
    --background-recommendation: var(--blue-50);
    --background-recommendation-weak: var(--blue-10);

    // Semantic Tokens - Surface
    --surface-overlay: rgba(var(--neutral-black-rgb), 0.8);
    --surface-overlay-weak: rgba(var(--neutral-white-rgb), 0.8);

    // Semantic Tokens - Line/Borders
    --border-blank: var(--neutral-white);
    --border-standard: var(--neutral-20);
    --border-strong: var(--neutral-100);
    --border-non-opaque: rgba(var(--neutral-50-rgb), 0.2);
    --border-block: var(--neutral-10);
    --border-accent: var(--olive-green-80);
    --border-positive: var(--olive-green-50);
    --border-warning: var(--orange-60);
    --border-error: var(--red-60);

    // Semantic Tokens - Programs
    --program-rappi: var(--rappi-neon);
    --program-turbo: var(--green-90);

    // Semantic Tokens - Skeleton
    --skeleton-standard: var(--neutral-20);
    --skeleton-weak: var(--neutral-10);

    --positive-turbo: var(--olive-green-80);
  }
`;

export const AppStyle = createGlobalStyle`
    ${additionalCssConfigs}
    ${cssVars}
    body, html, #root {
        height: 100%; width: 100%;
        margin: 0; padding: 0;
        box-sizing: border-box;
        *, *::before, *::after { box-sizing: border-box; }
    }
    h1, h2, h3, h4, h5, h6, p, ul, ol, li { margin: 0; padding: 0; }
    .${MF_NAME}-table-body { scrollbar-width: auto; }
    ::-webkit-scrollbar { width: 5px; height: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #eceff3; }
    ::-webkit-scrollbar-thumb:hover { background: #555; }
    ${body}
`;
