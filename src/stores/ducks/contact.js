import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  send: {
    target: null,
  },
  sendSuccess: null,
  sendError: ['payload'],
  setParameter: {
    parameter: null,
    value: null,
  },
  clearParameter: {
    parameter: null,
  },
  clearAllParameters: null,
});

export const INITIAL_STATE = {};

export const send = (state = INITIAL_STATE) => ({ ...state });
export const sendSuccess = (state = INITIAL_STATE) => ({ ...state });
export const sendError = (state = INITIAL_STATE) => ({ ...state });

export const setParameter = (state = INITIAL_STATE, { parameter, value }) => ({
  ...state,
  [parameter]: value,
});
export const clearParameter = (state = INITIAL_STATE, { parameter }) => ({
  ...state,
  [parameter]: undefined,
});

export const clearAllParameters = (state = INITIAL_STATE) => ({
  ...state,
  phone: undefined,
  message: undefined,
  email: undefined,
});

const contactReducer = createReducer(INITIAL_STATE, {
  [Types.SEND]: send,
  [Types.SEND_SUCCESS]: sendSuccess,
  [Types.SEND_ERROR]: sendError,
  [Types.SET_PARAMETER]: setParameter,
  [Types.CLEAR_PARAMETER]: clearParameter,
  [Types.CLEAR_ALL_PARAMETERS]: clearAllParameters,
});

export default contactReducer;
