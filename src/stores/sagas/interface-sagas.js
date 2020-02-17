import {
  call,
  put,
  takeLatest,
} from 'redux-saga/effects';

import { Types, Creators } from '../ducks/interface';

import Api from '../../utils/Api';

function* changeViewmode(action) {
  const {
    changeViewmodeSuccess,
  } = Creators;

  const {
    target,
    value,
  } = action.payload;

  yield put(changeViewmodeSuccess({ target, value }));
  /*
  yield put({
    type: 'CHANGE_VIEWMODE_SUCCESS',
    payload: {
      target: action.payload.target,
      value: action.payload.value,
    },
  });
  */
}

function* saveAccess(action) {
  const {
    saveAccessSuccess,
    saveAccessFail,
  } = Creators;

  const {
    url,
  } = action.payload;

  for (let i = 0; i < Api.length; i += 1) {
    try {
      const data = {
        url,
      };

      const request = yield call(Api[i].post, data);

      if (
        request.status === 200
        || request.status === 201
      ) {
        yield put(saveAccessSuccess());
        return;
      }
    } catch (e) {
      console.log(e);
      yield put(saveAccessFail({ e }));
    }
  }
}

function* changeTheme(action) {
  const {
    changeThemeSuccess,
  } = Creators;

  const {
    payload: theme,
  } = action;

  if (theme) {
    yield put(changeThemeSuccess({ theme }));
  }
}

export default function* InterfaceSagas() {
  const {
    CHANGE_VIEWMODE,
    CHANGE_THEME,
    SAVE_ACCESS,
  } = Types;
  yield takeLatest(CHANGE_VIEWMODE, changeViewmode);
  yield takeLatest(CHANGE_THEME, changeTheme);
  yield takeLatest(SAVE_ACCESS, saveAccess);
}
