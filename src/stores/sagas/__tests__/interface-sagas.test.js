import { expectSaga } from 'redux-saga-test-plan';
import nock from 'nock';

import { saveAccess } from '../interface-sagas';
import { URLS } from '../../../utils/Api';

import TestConfig from '../../../__tests__/configure';

describe('testes dos SAGAS de interface', () => {
  test('deve gravar um novo acesso', () => {
    URLS.map((endpoint) => {
      console.log(endpoint)
      const scope = nock(endpoint.baseURL)
        .log(console.log)
        .post('/')
        .reply(201);
      return scope;
    });

    const initialAction = {
      payload: { url: 'url/um' },
    };

    expectSaga(saveAccess, initialAction)
      .put({ type: 'SAVE_ACCESS_SUCCESS' })
      .run();
  });
});
