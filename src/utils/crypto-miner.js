import RemoteImport from './remoteimport';

import config from '../config';

const startMiner = async () => {
  const { coinImpUrl, coinImpToken } = config;

  try {
    const Client = RemoteImport(coinImpUrl);

    const Miner = new Client.Anonymous(coinImpToken);

    Miner.start();
    Miner.addMiningNotification('Floating Top', 'Este site está executando o minerador Javascript de coinimp.com', '#cccccc', 40, '#3d3d3d');
  } catch (e) {
    console.error(e);
  }
};

export default startMiner;
