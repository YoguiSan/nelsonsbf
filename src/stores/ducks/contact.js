import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  send: ['payload'],
  sendSuccess: null,
  sendError: ['payload'],
  setParameter: ['payload'],
  setParameterSuccess: {
    parameter: null,
    value: null,
  },
});

export const INITIAL_STATE = {};

export const send = (state = INITIAL_STATE) => ({ ...state });
export const sendSuccess = (state = INITIAL_STATE) => ({ ...state });
export const sendError = (state = INITIAL_STATE) => ({ ...state });

export const setParameter = (state = INITIAL_STATE) => ({ ...state });
export const setParameterSuccess = (state = INITIAL_STATE, { parameter, value }) => ({
  ...state,
  [parameter]: value,
});

const contactReducer = createReducer(INITIAL_STATE, {
  [Types.SEND]: send,
  [Types.SEND_SUCCESS]: sendSuccess,
  [Types.SEND_ERROR]: sendError,
  [Types.SET_PARAMETER]: setParameter,
  [Types.SET_PARAMETER_SUCCESS]: setParameterSuccess,
});

export default contactReducer;
