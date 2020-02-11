import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  changeViewmode: ['payload'],
  changeViewmodeSuccess: {
    target: null,
    value: null,
  },
  saveAccess: ['payload'],
  saveAccessSuccess: null,
  saveAccessFail: null,
});

const INITIAL_STATE = {
  selectedDisplay: {
    experiences: 'carousel',
    theme: 'glass',
  },
};

export const changeViewmode = (state = INITIAL_STATE) => ({ ...state });
export const changeViewmodeSuccess = (state = INITIAL_STATE, { target, value }) => ({
  ...state,
  selectedDisplay: {
    ...state.selectedDisplay,
    [target]: value,
  },
});

export const saveAccess = (state = INITIAL_STATE) => ({ ...state });
export const saveAccessSuccess = (state = INITIAL_STATE) => ({ ...state });
export const saveAccessFail = (state = INITIAL_STATE) => ({ ...state });

const contactReducer = createReducer(INITIAL_STATE, {
  [Types.CHANGE_VIEWMODE]: changeViewmode,
  [Types.CHANGE_VIEWMODE_SUCCESS]: changeViewmodeSuccess,
  [Types.SAVE_ACCESS]: saveAccess,
  [Types.SAVE_ACCESS_SUCCESS]: saveAccessSuccess,
  [Types.SAVE_ACCESS_FAIL]: saveAccessFail,
});

export default contactReducer;
