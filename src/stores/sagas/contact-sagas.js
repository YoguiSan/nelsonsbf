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
  Creators as InterfaceCreators
} from '../ducks/interface';

import ContactService from '../../services/contact';

const api = new ContactService();

const { toggleLoading } = InterfaceCreators;

function* setParameter(action) {
  const {
    setParameterSuccess,
  } = ContactCreators;

  const {
    payload: {
      parameter,
      value,
    },
  } = action;

  yield put(setParameterSuccess({ parameter, value }));
}

function* send(action) {
  const { payload: target } = action;

  const { sendSuccess, sendError } = ContactCreators;

  const state = yield select();

  let sendData;

  if (target === 'telegram') {
    const {
      contactState: {
        phone,
        message,
      },
    } = state;

    if (!phone || !message) {
      yield put({
        type: 'SHOW_MESSAGE',
        payload: {
          text: 'Favor informar o telefone e a mensagem para que possamos entrar em contato',
        },
      });
      return;
    }

    sendData = { phone, message };
  } else {
    const {
      mail: from,
      subject,
      message: body,
    } = state;
    sendData = { from, subject, body };
  }

  yield put(toggleLoading({ loading: true }));

  try {
    const { status, data } = yield call(api.send, target, sendData);

    if (
      status === 200
      || status === 201
      || status === 204
    ) {
      yield put(sendSuccess({ data }));
    } else {
      yield put(sendError({ status, data }));
    }
  } catch (e) {
    yield put(sendError({ status: e, data: e.message }));
  } finally {
    yield put(toggleLoading({ loading: false }));
  }
}

export default function* contactSagas() {
  const {
    SET_PARAMETER,
    SEND,
  } = ContactTypes;

  yield takeLatest(SET_PARAMETER, setParameter);
  yield takeLatest(SEND, send);
}
