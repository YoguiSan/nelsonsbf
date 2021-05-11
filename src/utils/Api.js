import axios from 'axios';

const environment = process.env.GATSBY_ENVIRONMENT;

const Api = [];

export const URLS = [
  {
    baseURL: process.env.GATSBY_FLASK_BACKEND_URL,
    headers: {},
  }, {
    baseURL: process.env.GATSBY_SPRING_BACKEND_URL,
    headers: {},
  },
];

URLS.map((endpoint) => {
  Api.push(axios.create({ ...endpoint }));
  return endpoint;
});

export default Api;
