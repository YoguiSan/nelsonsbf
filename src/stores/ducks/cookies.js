import { createReducer, createActions } from 'reduxsauce';

export const { Types, Creators } = createActions({
  changePermissions: null,
});

export const INITIAL_STATE = {
  strictlyFunctional: true,
  performance: false,
};

export const changePermissions = (
  state = INITIAL_STATE,
  {
    permissions,
  },
) => ({
  ...state,
  ...permissions,
});

const cookiesReducer = createReducer(INITIAL_STATE, {
  [Types.CHANGE_PERMISSIONS]: changePermissions,
});

export default cookiesReducer;
