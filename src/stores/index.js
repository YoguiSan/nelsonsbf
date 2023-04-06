import { createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import Sagas from './sagas';
import Reducers from './ducks';

const initializeStore = () => {
  const composeEnhancers = (window && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

  const sagaMiddleware = createSagaMiddleware();

  const persistConfig = {
    key: 'root',
    storage,
  };
  const persistedReducer = persistReducer(persistConfig, Reducers);

  const createdStore = createStore(
    persistedReducer,
    composeEnhancers(applyMiddleware(sagaMiddleware)),
  );
  Sagas.map((Saga) => sagaMiddleware.run(Saga));

  return createdStore;
};

export const runPersistor = (Store) => persistStore(Store);

export default initializeStore;
