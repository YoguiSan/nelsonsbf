import {
  call,
  put,
  takeLatest,
} from 'redux-saga/effects';

import {
  Types,
  Creators,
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

  const request = yield call(api.sendMail, null);
}

function* sendTelegram(action) {
  const {
    payload,
  } = action;

  const request = yield call(api.sendTelegram, null);
}

export default function* contactSagas() {
  const {
    SET_PARAMETER,
    SEND_EMAIL,
    SEND_TELEGRAM,
  } = Types;

  yield takeLatest(SET_PARAMETER, setParameter);
  yield takeLatest(SEND_EMAIL, sendEmail);
  yield takeLatest(SEND_TELEGRAM, sendTelegram);
}
