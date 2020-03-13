import { expectSaga } from 'redux-saga-test-plan';
import nock from 'nock';

import { saveAccess } from '../interface-sagas';
import { URLS } from '../../../utils/Api';

describe('testes dos SAGAS de interface', () => {
  test('deve gravar um novo acesso', () => {
    URLS.map((endpoint) => {
      const scope = nock(endpoint.baseURL)
        .post('/')
        .reply(201);
      return scope;
    });

    const initialAction = {
      url: 'url/um',
    };

    expectSaga(saveAccess, initialAction)
      .put({ type: 'SAVE_ACCESS_SUCCESS' })
      .run();
  });
});
