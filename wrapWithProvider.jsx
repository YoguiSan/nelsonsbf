import { element as reactElement } from 'prop-types';
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import createStore, { runPersistor } from './src/stores';

const Wrapper = ({ element }) => {
  const isBrowser = typeof window !== 'undefined';
  /*
  const [Store, setStore] = useState();
  const [Persistor, setPersistor] = useState();

  useEffect(() => {
    setStore(createStore());
  }, []);

  useEffect(() => {
    if (Store) {
      setPersistor(runPersistor(Store));
    }
  }, [Store]);
  */

  let Store;
  let Persistor;

  if (isBrowser) {
    Store = createStore();
    Persistor = runPersistor(Store);
  }

  return (
    <>
      {
        Store && Persistor
          ? (
            <Provider store={Store}>
              <PersistGate loading={null} persistor={Persistor}>
                {element}
              </PersistGate>
            </Provider>
          )
          : (
            <div id="store-loader">
              <span id="store-loader-sweeper" />
              <h1>Store e Persistor iniciando...</h1>
            </div>
          )
      }
    </>
  );
};

Wrapper.propTypes = {
  element: reactElement.isRequired,
};

export default Wrapper;
