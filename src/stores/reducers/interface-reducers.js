import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  changeViewmode: ['payload'],
  changeViewmodeSuccess: {
    target: null,
    value: null,
  },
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

const contactReducer = createReducer(INITIAL_STATE, {
  [Types.CHANGE_VIEWMODE]: changeViewmode,
  [Types.CHANGE_VIEWMODE_SUCCESS]: changeViewmodeSuccess,
});

export default contactReducer;
