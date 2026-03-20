export const isStaging = import.meta.env.MODE === 'staging';
export const isLocal = import.meta.env.MODE === 'development';

let BASE_URL = '';
let JWT = '';
let USER_TOKEN = '';

if (isLocal || isStaging) {
  BASE_URL = import.meta.env.REACT_APP_BASE_URL || '';
  JWT = import.meta.env.REACT_APP_JWT || '';
  USER_TOKEN = import.meta.env.REACT_APP_USER_TOKEN || '';
}

export { BASE_URL, JWT, USER_TOKEN };
