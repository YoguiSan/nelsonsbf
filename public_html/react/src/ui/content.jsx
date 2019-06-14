import React from 'react';
import Routes from '../routes';
import Pixlee from '../utils/pixlee_widget_1_0_0';
// import miner from "../utils/miner"

export default class Content extends React.Component {
  componentDidMount() {
    try {
      Pixlee.init({ apiKey: 'T0wE9UJY3HECgdVTFZwV' }); Pixlee.addSimpleWidget({ widgetId: '12906' });
      // miner()
    } catch (ex) {
      console.log(ex);
    }
  }

  render() {
    return (
      <main>
        <Routes />
      </main>
    );
  }
}
