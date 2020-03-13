const INITIAL_STATE = {

};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case 'SET_PARAMETER_SUCCESS':
      return {
        ...state,
        [action.payload.index]: action.payload.value,
      };
    default:
      return state;
  }
};
