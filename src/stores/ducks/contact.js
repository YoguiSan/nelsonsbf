import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  sendMail: null,
  sendTelegram: null,
  setParameter: null,
  setParameterSuccess: {
    payload: {
      parameter: null,
      value: null,
    },
  },
});

const INITIAL_STATE = {

};

export const sendMail = (state = INITIAL_STATE) => ({ ...state });
export const sendTelegram = (state = INITIAL_STATE) => ({ ...state });

export const setParameter = (state = INITIAL_STATE) => ({ ...state });
export const setParameterSuccess = (state = INITIAL_STATE, { parameter, value }) => {
  return ({
    ...state,
    [parameter]: value,
  });
};

const contactReducer = createReducer(INITIAL_STATE, {
  [Types.SEND_MAIL]: sendMail,
  [Types.SEND_TELEGRAM]: sendTelegram,
  [Types.SET_PARAMETER]: setParameter,
});

export default contactReducer;
