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

export default function* contactSagas(action) {
  yield takeLatest('SET_PARAMETER_REQUEST', setParameter);
}
