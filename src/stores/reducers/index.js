import { combineReducers } from 'redux';

import InterfaceReducers from './interface-reducers';
import ContactReducers from './contact-reducers';

const Reducers = combineReducers({
  interfaceState: InterfaceReducers,
  contactState: ContactReducers,
});

export default Reducers;
