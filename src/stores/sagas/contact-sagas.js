import {
  put,
  takeLatest,
} from 'redux-saga/effects';

export function* setParameter(action) {
  const {
    payload,
  } = action;

  yield put({
    type: 'SET_PARAMETER_SUCCESS',
    payload,
  });
}

export function* sendEmail(action) {

}

export function* sendTelegram(action) {
  
}

export default function* contactSagas(action) {
  yield takeLatest('SET_PARAMETER_REQUEST', setParameter);
  yield takeLatest('SEND_EMAIL_REQUEST', sendEmail);
  yield takeLatest('SEND_TELEGRAM_REQUEST', sendTelegram);
}
