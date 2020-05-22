import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  changeViewmode: ['payload'],
  changeViewmodeSuccess: {
    target: null,
    value: null,
  },
  changeTheme: ['payload'],
  changeThemeSuccess: {
    theme: null,
  },
  saveAccess: ['payload'],
  saveAccessSuccess: null,
  saveAccessFail: null,
  showMessage: ['payload'],
  showMessageSuccess: ['payload'],
  clearMessage: null,
});

export const INITIAL_STATE = {
  selectedDisplay: {
    experiences: 'carousel',
    theme: 'glass',
  },
};

export const changeTheme = (state = INITIAL_STATE) => ({ ...state });
export const changeThemeSuccess = (state = INITIAL_STATE, { theme }) => ({
  ...state,
  theme,
});

export const changeViewmode = (state = INITIAL_STATE) => ({ ...state });
export const changeViewmodeSuccess = (state = INITIAL_STATE, { target, value }) => ({
  ...state,
  selectedDisplay: {
    ...state.selectedDisplay,
    [target]: value,
  },
});

export const showMessage = (state = INITIAL_STATE) => ({ ...state });
export const showMessageSuccess = (state = INITIAL_STATE, { payload }) => {
  const { text, type, timeout } = payload;
  return ({
    ...state,
    text,
    type,
    timeout,
  });
};

export const clearMessage = (state = INITIAL_STATE) => ({
  ...state,
  text: undefined,
  type: undefined,
  timeout: undefined,
});

export const saveAccess = (state = INITIAL_STATE) => ({ ...state });
export const saveAccessSuccess = (state = INITIAL_STATE) => ({ ...state });
export const saveAccessFail = (state = INITIAL_STATE) => ({ ...state });

const contactReducer = createReducer(INITIAL_STATE, {
  [Types.CHANGE_VIEWMODE]: changeViewmode,
  [Types.CHANGE_VIEWMODE_SUCCESS]: changeViewmodeSuccess,
  [Types.CHANGE_THEME]: changeTheme,
  [Types.CHANGE_THEME_SUCCESS]: changeThemeSuccess,
  [Types.SAVE_ACCESS]: saveAccess,
  [Types.SAVE_ACCESS_SUCCESS]: saveAccessSuccess,
  [Types.SAVE_ACCESS_FAIL]: saveAccessFail,
  [Types.SHOW_MESSAGE]: showMessage,
  [Types.SHOW_MESSAGE_SUCCESS]: showMessageSuccess,
  [Types.CLEAR_MESSAGE]: clearMessage,
});

export default contactReducer;
