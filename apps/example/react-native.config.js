const path = require('path');
const pkg = require('../../packages/react-native-shake/package.json');

module.exports = {
  dependencies: {
    [pkg.name]: {
      root: path.join(__dirname, '../../packages/react-native-shake'),
      platforms: {
        // Codegen script incorrectly fails without this
        // So we explicitly specify the platforms with empty object
        ios: {},
        android: {},
      },
    },
  },
};
