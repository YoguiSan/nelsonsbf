import { combineReducers } from 'redux';

import { URLS } from '../utils/Api';

import rootSaga from '../stores/sagas';
import { sagaMiddleware } from '../stores';

import contactReducer, { INITIAL_STATE as contactState } from '../stores/ducks/contact';
import interfaceReducer, { INITIAL_STATE as interfaceState } from '../stores/ducks/interface';

// axios.defaults.adapter = require('axios/lib/adapters/http');

// import 'axios/lib/adapters/http';

const initialState = {
  contactState,
  interfaceState,
};

const initialReducer = combineReducers({
  contactState: contactReducer,
  interfaceState: interfaceReducer,
});

const optionsPermissions = {
  'Access-Control-Allow-Origin': '*',
  'Content-Type': 'application:json',
  // 'Access-Control-Allow-Headers': 'nmIdSessao, nmIdTransacao',
};

const contactServiceMock = jest.mock(
  '../services/contact',
  () => jest.fn().mockImplementation(() => ({
    send: jest.fn(),
  })),
);

const accessServiceMock = jest.mock(
  '../services/access',
  () => jest.fn().mockImplementation(() => ({
    save: jest.fn(),
    get: jest.fn(),
  })),
);

const serviceMocks = [
  contactServiceMock,
  accessServiceMock,
];

const defaultReplyHeaders = ({ 'access-control-allow-origin': '*' });

describe('configuração de reducer e estado inicial para uso em outros testes', () => {
  test('reducer foi configurado com sucesso', () => {
    expect(typeof (initialReducer)).toEqual('function');
  });

  test('estado inicial foi configurado com sucesso', () => {
    expect(typeof (initialState)).toEqual('object');
  });

  test('root saga importada e executada', () => {
    rootSaga.map(saga => sagaMiddleware.run(saga));
  });
});

const errorMessages = {
  400: 'Request failed with status code 400',
  403: 'Não existe uma sessão criada para esta requisição. Solicite um novo acesso ou se autentique novamente.',
};

const TestConfigurations = {
  initialState,
  initialReducer,
  serviceMocks,
  optionsPermissions,
  URLS,
  errorMessages,
  defaultReplyHeaders,
};

export default TestConfigurations;
