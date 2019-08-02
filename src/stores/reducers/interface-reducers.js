const INITIAL_STATE = {
  selectedDisplay: {
    experiences: 'carousel',
  },
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case 'CHANGE_VIEWMODE_SUCCESS':
      return {
        ...state,
        selectedDisplay: {
          ...state.selectedDisplay,
          [action.payload.target]: action.payload.value,
        },
      };
    default:
      return state;
  }
};
