import { expectSaga } from 'redux-saga-test-plan';
import nock from 'nock';

import { send } from '../contact-sagas';
import { Creators } from '../../ducks/contact';
import { Creators as InterfaceCreators } from '../../ducks/interface';

import TestConfig from '../../../__tests__/configure';

const {
  initialState,
  initialReducer,
  URLS,
  defaultReplyHeaders,
  optionsPermissions,
} = TestConfig;

const {
  sendSuccess,
  sendError,
} = Creators;

const {
  showMessage,
  toggleLoading,
} = InterfaceCreators;

describe('testes de envio de e-mail', () => {
  const currentState = {
    ...initialState,
    contactState: {
      email: 'e@mail.com',
      subject: 'assunto',
      message: 'mensagem',
    },
  };

  test('envia um e-mail', () => {
    URLS.map((url) => nock(url.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .options('/email')
      .reply(200, null, optionsPermissions)
      .post('/email')
      .reply(201));

    return expectSaga(send, { target: 'email' })
      .withReducer(initialReducer)
      .withState(currentState)
      .put(toggleLoading({ loading: true }))
      .put(showMessage({
        messageType: 'success',
        text: 'Mensagem enviada',
      }))
      .put(sendSuccess())
      .put(toggleLoading({ loading: false }))
      .run();
  });

  test('ocorre erro ao enviar um e-mail', () => {
    URLS.map((url) => nock(url.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .options('/email')
      .reply(200, null, optionsPermissions)
      .post('/email')
      .reply(400));

    return expectSaga(send, { target: 'email' })
      .withReducer(initialReducer)
      .withState(currentState)
      .put(toggleLoading({ loading: true }))
      .put(showMessage({
        messageType: 'error',
        text: 'Ocorreu um erro ao enviar sua mensagem',
      }))
      .put(sendError())
      .put(toggleLoading({ loading: false }))
      .run();
  });
});

describe('testes de envio de mensagens via API do Telegram', () => {
  const currentState = {
    ...initialState,
    contactState: {
      phone: '11987654321',
      message: 'mensagem',
    },
  };

  test('envia uma mensagem via Telegram', () => {
    URLS.map((url) => nock(url.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .options('/email')
      .reply(200, null, optionsPermissions)
      .post('/telegram')
      .reply(201));

    return expectSaga(send, { target: 'telegram' })
      .withReducer(initialReducer)
      .withState(currentState)
      .put(toggleLoading({ loading: true }))
      .put(showMessage({
        messageType: 'success',
        text: 'Mensagem enviada',
      }))
      .put(sendSuccess())
      .put(toggleLoading({ loading: false }))
      .run();
  });

  test('ocorre erro ao enviar uma mensagem via Telegram', () => {
    URLS.map((url) => nock(url.baseURL)
      .defaultReplyHeaders(defaultReplyHeaders)
      .options('/email')
      .reply(200, null, optionsPermissions)
      .post('/telegram')
      .reply(400));

    return expectSaga(send, { target: 'telegram' })
      .withReducer(initialReducer)
      .withState(currentState)
      .put(toggleLoading({ loading: true }))
      .put(sendError())
      .put(showMessage({
        messageType: 'error',
        text: 'Ocorreu um erro ao enviar sua mensagem',
      }))
      .put(toggleLoading({ loading: false }))
      .run();
  });
});
