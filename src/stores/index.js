import { createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import Reducers from './ducks';

import InterfaceSaga from './sagas/interface-sagas';
import ContactSaga from './sagas/contact-sagas';

const sagaMiddleware = createSagaMiddleware();
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// const Store = createStore(Reducers, composeEnhancers(applyMiddleware(sagaMiddleware)));
const persistConfig = {
  key: 'root',
  storage,
};

const persistedReducer = persistReducer(persistConfig, Reducers);
export const Store = createStore(
  persistedReducer,
  composeEnhancers(applyMiddleware(sagaMiddleware)),
);

export const persistor = persistStore(Store);

sagaMiddleware.run(InterfaceSaga);
sagaMiddleware.run(ContactSaga);

export const action = (type, payload) => Store.dispatch({ type, payload });

// export default Store;
