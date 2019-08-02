import { combineReducers } from 'redux';

import InterfaceReducers from './interface-reducers';

const Reducers = combineReducers({
  interface: InterfaceReducers,
});

export default Reducers;
