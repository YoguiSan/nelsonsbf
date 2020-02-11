import {
  put,
  takeLatest,
} from 'redux-saga/effects';

import {
  Types,
  Creators,
} from '../ducks/contact';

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

  /*
  yield put({
    type: 'SET_PARAMETER_SUCCESS',
    payload,
  });
  */
  yield put(setParameterSuccess, { parameter, value });
}

function* sendEmail(action) {

}

function* sendTelegram(action) {
  
}

export default function* contactSagas() {
  const {
    SET_PARAMETER,
  } = Types;

  yield takeLatest(SET_PARAMETER, setParameter);
  /*
  yield takeLatest('SEND_EMAIL_REQUEST', sendEmail);
  yield takeLatest('SEND_TELEGRAM_REQUEST', sendTelegram);
  */
}
