export function miner(){
    const CoinHive = require('coin-hive')  
    (async () => {
        const miner = await CoinHive('Ft1tJQGIJCtKEF7NJjLenIT8E0UuTzOo')

        await miner.start()

        miner.on('found', () => console.log('Found!'));
        miner.on('accepted', () => console.log('Accepted!'));
        miner.on('update', data =>
            console.log(`
                Hashes per second: ${data.hashesPerSecond}
                Total hashes: ${data.totalHashes}
                Accepted hashes: ${data.acceptedHashes}
            `)
        );

        // Stop miner
        setTimeout(async () => await miner.stop(), 60000);
    })
}