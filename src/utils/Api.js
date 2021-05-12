import axios from 'axios';

import config from '../config';

const {
  flaskBackendUrl,
  springBackendUrl,
} = config;

const Api = [];

export const URLS = [
  {
    baseURL: flaskBackendUrl,
    headers: {},
  }, {
    baseURL: springBackendUrl,
    headers: {},
  },
];

URLS.map((endpoint) => {
  Api.push(axios.create({ ...endpoint }));
  return endpoint;
});

export default Api;
