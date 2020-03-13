const jestConfig = require('./jest.config');

module.exports = {
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  jest: { jestConfig },
};
