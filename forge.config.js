const path = require('path')
const fs = require('node:fs/promises');

module.exports = {
  plugins: [
    {
      name: "@electron-forge/plugin-auto-unpack-natives",
      config: {}
    }
  ],
  packagerConfig: {
    overwrite: true,
    asar: true,
    icons: "icons/win/icon.ico",
    ignore: [
      /^\/\.yarn/,
      /^\/\.git/,
      /^\/out\b/,
      /^\/src\b/,
    ],
  },
  makers: [
    {
      name: '@electron-forge/maker-deb',
      platforms: ['linux'],
      config: {
        options: {
          maintainer: 'aldwin7894',
          homepage: 'https://aldwin7894.dev'
        }
      }
    },
  ],
  hooks: {
    packageAfterPrune: async (_config, buildPath) => {
      const gypPath = path.join(
        buildPath,
        'node_modules',
        'register-scheme',
        'build',
        'node_gyp_bins'
      );
      await fs.rm(gypPath, { recursive: true, force: true });
    }
  }
}
