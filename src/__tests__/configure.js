import { combineReducers } from 'redux';

import { URLS } from '../utils/Api';

import contactReducer, { INITIAL_STATE as contactState } from '../stores/ducks/contact';
import interfaceReducer, { INITIAL_STATE as interfaceState } from '../stores/ducks/interface';
import initializeStore, { runPersistor } from '../stores';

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
  const store = initializeStore();

  test('reducer foi configurado com sucesso', () => {
    expect(typeof (initialReducer)).toEqual('function');
  });

  test('estado inicial foi configurado com sucesso', () => {
    expect(typeof (initialState)).toEqual('object');
  });

  test('store criada com sucesso', () => {
    expect(store).toBeDefined();
  });

  test('persistor criado com sucesso', () => {
    const persistor = runPersistor(store);

    expect(persistor).toBeDefined();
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
