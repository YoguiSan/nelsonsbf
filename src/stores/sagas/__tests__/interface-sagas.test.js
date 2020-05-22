import { expectSaga } from 'redux-saga-test-plan';
import nock from 'nock';

import { saveAccess } from '../interface-sagas';

import TestConfig from '../../../__tests__/configure';

const {
  URLS,
  optionsPermissions,
  defaultReplyHeaders,
} = TestConfig;

describe('testes dos SAGAS de interface', () => {
  test('deve gravar um novo acesso', () => {
    URLS.map((endpoint) => {
      const scope = nock(endpoint.baseURL)
        .log(console.log)
        .defaultReplyHeaders(defaultReplyHeaders)
        .options('/access')
        .reply(200, null, optionsPermissions)
        .post('/access')
        .reply(201);
      return scope;
    });

    const initialAction = {
      payload: { url: 'url/um' },
    };

    return expectSaga(saveAccess, initialAction)
      .put({ type: 'SAVE_ACCESS_SUCCESS' })
      .run();
  });
});
