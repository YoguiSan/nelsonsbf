import {
  call,
  put,
  takeLatest,
} from 'redux-saga/effects';

import Api from '../../utils/Api';

export function* changeViewmode(action) {
  yield put({
    type: 'CHANGE_VIEWMODE_SUCCESS',
    payload: {
      target: action.payload.target,
      value: action.payload.value,
    },
  });
}

export function* saveAccess(action) {
  const {
    url,
  } = action.payload;

  for (let i = 0; i < Api.length; i += 1) {
    try {
      const data = {
        url,
      };

      const request = yield call(Api[i].post, data);

      if (request.status === 200) {
        yield put({
          type: 'SAVE_ACCESS_SUCCESS',
        });
        return;
      }
    } catch (e) {
      console.log(e);
      yield put({
        type: 'SAVE_ACCESS_FAILED',
        payload: {
          message: e,
        },
      });
    }
  }
}

export default function* InterfaceSagas() {
  yield takeLatest('CHANGE_VIEWMODE_REQUEST', changeViewmode);
  yield takeLatest('SAVE_ACCESS_REQUEST', saveAccess);
}
