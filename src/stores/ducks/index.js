import { combineReducers } from 'redux';

import InterfaceReducers from './interface';
import ContactReducers from './contact';

const Reducers = combineReducers({
  interfaceState: InterfaceReducers,
  contactState: ContactReducers,
});

export default Reducers;
