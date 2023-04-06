import { combineReducers } from 'redux';

import InterfaceReducers from './interface';
import ContactReducers from './contact';
import CookiesReducers from './cookies';

const Reducers = combineReducers({
  interfaceState: InterfaceReducers,
  contactState: ContactReducers,
  cookiesState: CookiesReducers,
});

export default Reducers;
