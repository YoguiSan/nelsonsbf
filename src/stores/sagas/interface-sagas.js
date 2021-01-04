import {
  call,
  delay,
  put,
  takeLatest,
} from 'redux-saga/effects';

import { Types, Creators } from '../ducks/interface';

import AccessService from '../../services/access';

const api = new AccessService();

const { toggleLoading: toggleLoadingCreator } = Creators;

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

export function* toggleLoading({ element, loading }) {
  const { toggleLoadingSuccess, toggleLoadingElementSuccess } = Creators;
  if (element) {
    yield put(toggleLoadingElementSuccess({ element, loading }));
  } else {
    yield put(toggleLoadingSuccess({ loading }));
  }
}

export function* saveAccess({ url }) {
  const {
    saveAccessSuccess,
    saveAccessFail,
  } = Creators;

  yield put(toggleLoadingCreator({ loading: true }));

  try {
    const accessData = {
      url,
    };
    const { status, data } = yield call(api.save, accessData);
    if (
      status === 200
      || status === 201
      || status === 204
    ) {
      yield put(saveAccessSuccess());
    } else {
      yield put(saveAccessFail({ status, data }));
    }
  } catch (e) {
    console.log(e);
    yield put(saveAccessFail({ status: e, data: e.message }));
  } finally {
    yield put(toggleLoadingCreator({ loading: false }))
  }
}

export function* getAccesses() {
  const { getAccessesSuccess, getAccessesFail } = Creators;
  try {
    const { status, data } = yield call(api.get);

    if (
      status === 200
      || status === 201
      || status === 204
    ) {
      yield put(getAccessesSuccess({ status, data }));
    } else {
      yield put(getAccessesFail({ status, data }));
    }
  } catch (e) {
    console.log(e);
    yield put(getAccessesFail({ status: e, data: e.message }));
  }
}

export function* changeTheme({ theme }) {
  const {
    changeThemeSuccess,
  } = Creators;

  if (theme) {
    yield put(changeThemeSuccess({ theme }));
  }
}

export function* showMessage(action) {
  const { showMessageSuccess, clearMessage } = Creators;
  const {
    payload: {
      text,
      type = 'warning',
      timeout = '5000',
    },
  } = action;

  if (text && type && timeout) {
    yield put(showMessageSuccess({ text, type, timeout }));
  }
  yield delay(timeout);
  yield put(clearMessage());
}

export default function* InterfaceSagas() {
  const {
    CHANGE_VIEWMODE,
    CHANGE_THEME,
    SAVE_ACCESS,
    SHOW_MESSAGE,
    TOGGLE_LOADING,
  } = Types;
  yield takeLatest(CHANGE_VIEWMODE, changeViewmode);
  yield takeLatest(CHANGE_THEME, changeTheme);
  yield takeLatest(SAVE_ACCESS, saveAccess);
  yield takeLatest(SHOW_MESSAGE, showMessage);
  yield takeLatest(TOGGLE_LOADING, toggleLoading);
}
