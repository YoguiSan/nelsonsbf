import axios from 'axios';

const environment = process.env.REACT_APP_ENVIRONMENT;

const Api = [];

export const URLS = [
  {
    baseURL: process.env.REACT_APP_FLASK_BACKEND_URL,
    headers: {},
  }, {
    baseURL: process.env.REACT_APP_SPRING_BACKEND_URL,
    headers: {},
  },
];

URLS.map((endpoint) => {
  Api.push(axios.create({ ...endpoint }));
  return endpoint;
});

export default Api;
