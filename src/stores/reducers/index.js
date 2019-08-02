import { combineReducers } from 'redux';

import InterfaceReducers from './interface-reducers';

const Reducers = combineReducers({
  interfaceState: InterfaceReducers,
});

export default Reducers;
