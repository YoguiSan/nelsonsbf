import {
  put,
  takeLatest,
} from 'redux-saga/effects';

export function* toggleExperiencesViewmode(action) {
  yield put({
    type: 'TOGGLE_EXPERIENCES_VIEWMODE_SUCCESS',
    payload: action.payload,
  });
}

export default function* InterfaceSagas(action) {
  yield takeLatest('TOGGLE_EXPERIENCES_VIEWMODE_REQUEST', toggleExperiencesViewmode)
}