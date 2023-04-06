import { expectSaga } from 'redux-saga-test-plan';
import nock from 'nock';

import {
  saveAccess,
  getAccesses,
} from '../interface-sagas';

import {
  Creators,
} from '../../ducks/interface';

import TestConfig from '../../../__tests__/configure';

const {
  URLS,
  optionsPermissions,
  defaultReplyHeaders,
} = TestConfig;

const {
  toggleLoading,
  saveAccessSuccess,
  saveAccessFail,
  getAccessesSuccess,
  getAccessesFail,
} = Creators;

describe('testes de gravação de acesso', () => {
  test('grava um novo acesso', () => {
    URLS.map((endpoint) => nock(endpoint.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .options('/access')
      .reply(200, null, optionsPermissions)
      .post('/access')
      .reply(201));

    const initialAction = {
      payload: { url: 'url/um' },
    };

    return expectSaga(saveAccess, initialAction)
      .put(toggleLoading({ loading: true }))
      .put(saveAccessSuccess())
      .put(toggleLoading({ loading: false }))
      .run();
  });

  test('ocorre erro ao gravar acesso', () => {
    URLS.map((endpoint) => nock(endpoint.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .options('/access')
      .reply(200, null, optionsPermissions)
      .post('/access')
      .reply(400));

    const initialAction = {
      payload: { url: 'url/um' },
    };

    return expectSaga(saveAccess, initialAction)
      .put(toggleLoading({ loading: true }))
      .put(saveAccessFail())
      .put(toggleLoading({ loading: false }))
      .run();
  });
});

describe('testes de busca dos dados de acesso', () => {
  test('busca a lista de acessos', () => {
    URLS.map((endpoint) => nock(endpoint.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .get('/access')
      .reply(200, {}));

    expectSaga(getAccesses)
      .put(getAccessesSuccess({}))
      .run();
  });

  test('ocorre erro ao buscar a lista de acessos', () => {
    URLS.map((endpoint) => nock(endpoint.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .get('/access')
      .reply(400));

    expectSaga(getAccesses)
      .put(getAccessesFail({}))
      .run();
  });
});
