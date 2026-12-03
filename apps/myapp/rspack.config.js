const { join } = require('node:path');
const { NxAppRspackPlugin } = require('@nx/rspack/app-plugin');

module.exports = {
  output: {
    path: join(__dirname, '../../dist/apps/myapp'),
  },
  plugins: [
    new NxAppRspackPlugin({
      target: 'node',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: true,
    }),
  ],
};
