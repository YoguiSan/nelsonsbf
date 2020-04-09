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
}

export function* saveAccess(action) {
  const {
    saveAccessSuccess,
    saveAccessFail,
  } = Creators;

  const {
    url,
  } = action.payload;

  let success = false;

  for (let i = 0; i < Api.length; i += 1) {
    if (!success) {
      try {
        const data = {
          url,
        };

        const request = yield call(Api[i].post, data);

        if (
          request.status === 200
          || request.status === 201
        ) {
          success = true;
          return yield put(saveAccessSuccess());
        }
      } catch (e) {
        console.log(e);
        return yield put(saveAccessFail({ e }));
      }
    } else {
      return yield put(saveAccessSuccess());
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
