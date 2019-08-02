import { createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';
import Reducers from './reducers';

import InterfaceSaga from './sagas/interface-sagas';

const sagaMiddleware = createSagaMiddleware();
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const Store = createStore(Reducers, composeEnhancers(applyMiddleware(sagaMiddleware)));

sagaMiddleware.run(InterfaceSaga);

export const action = (type, payload) => Store.dispatch({ type, payload });

export default Store;
