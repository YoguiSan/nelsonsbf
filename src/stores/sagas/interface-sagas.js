import {
  put,
  takeLatest,
} from 'redux-saga/effects';

export function* changeViewmode(action) {
  yield put({
    type: 'CHANGE_VIEWMODE_SUCCESS',
    payload: {
      target: action.payload.target,
      value: action.payload.value,
    },
  });
}

export default function* InterfaceSagas() {
  yield takeLatest('CHANGE_VIEWMODE_REQUEST', changeViewmode);
}
