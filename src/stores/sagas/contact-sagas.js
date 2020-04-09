import {
  call,
  put,
  takeLatest,
} from 'redux-saga/effects';

import {
  Types as ContactTypes,
  Creators as ContactCreators,
} from '../ducks/contact';
import ContactService from '../../services/contact';

const api = new ContactService();

function* setParameter(action) {
  const {
    setParameterSuccess,
  } = Creators;

  const {
    payload: {
      parameter,
      value,
    },
  } = action;

  yield put(setParameterSuccess, { parameter, value });
}

function* sendEmail(action) {
  const {
    payload,
  } = action;

  const { sendEmailSuccess, sendEmailError } = ContactCreators;

  try {
    const request = yield call(api.send, 'email', null);

    if (request.status === 201) {
      yield put(sendEmailSuccess());
    } else {
      yield put(sendEmailError());
    }
  } catch (error) {
    yield put(sendEmailError(error));
  }
}

function* sendTelegram(action) {
  const {
    payload,
  } = action;

  const request = yield call(api.send, 'telegram', null);
}

export default function* contactSagas() {
  const {
    SET_PARAMETER,
    SEND_EMAIL,
    SEND_TELEGRAM,
  } = ContactTypes;

  yield takeLatest(SET_PARAMETER, setParameter);
  yield takeLatest(SEND_EMAIL, sendEmail);
  yield takeLatest(SEND_TELEGRAM, sendTelegram);
}
