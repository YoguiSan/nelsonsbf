import {
  call,
  put,
  select,
  takeLatest,
} from 'redux-saga/effects';

import {
  Types as ContactTypes,
  Creators as ContactCreators,
} from '../ducks/contact';

import {
  Creators as InterfaceCreators,
} from '../ducks/interface';

import ContactService from '../../services/contact';

const api = new ContactService();

const { toggleLoading, showMessage } = InterfaceCreators;

export function* send({ target }) {
  const { sendSuccess, sendError } = ContactCreators;

  const { contactState } = yield select();

  let sendData;

  if (target === 'telegram') {
    const {
      phone,
      message,
    } = contactState;

    if (!phone || !message) {
      yield put(showMessage({ text: 'Favor informar o telefone e a mensagem para que possamos entrar em contato' }));
    } else {
      sendData = { phone, message };
    }
  } else if (target === 'email') {
    const {
      email: from,
      subject,
      message: body,
    } = contactState;

    if (!from || !body) {
      yield put(showMessage({ text: 'Favor informar o e-mail e a mensagem para que possamos entrar em contato' }));
    } else {
      sendData = { from, subject, body };
    }
  }

  yield put(toggleLoading({ loading: true }));

  try {
    if (sendData) {
      const { status, data } = yield call(api.send, target, sendData);
      switch (status) {
        case 200:
        case 201:
        case 204:
          yield put(sendSuccess({ data }));
          yield put(showMessage({
            messageType: 'success',
            text: 'Mensagem enviada',
          }));
          break;
        default:
          yield put(sendError({ status, data }));
          break;
      }
    }
  } catch (e) {
    yield put(sendError({ status: e, data: e.message }));
    yield put(showMessage({
      messageType: 'error',
      text: 'Ocorreu um erro ao enviar sua mensagem',
    }));
  } finally {
    yield put(toggleLoading({ loading: false }));
  }
}

export default function* contactSagas() {
  const {
    SEND,
  } = ContactTypes;

  yield takeLatest(SEND, send);
}
