const path = require('path');

module.exports = {
  entry: {
    app: './js/intro.js',
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    filename: './js/intro.js',
  },
};
