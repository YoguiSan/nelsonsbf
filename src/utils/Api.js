import axios from 'axios';

import config from '../config';

const {
  flaskBackendUrl,
  springBackendUrl,
  nodeBackendUrl,
} = config;

const Api = [];

export const URLS = [
  {
    baseURL: flaskBackendUrl,
    headers: {},
    name: 'Flask',
  }, {
    baseURL: springBackendUrl,
    headers: {},
    name: 'Spring',
  }, {
    baseURL: nodeBackendUrl,
    headers: {},
    name: 'Node',
  },
];

URLS.map((endpoint) => {
  Api.push(axios.create({ ...endpoint }));
  return endpoint;
});

export default Api;
