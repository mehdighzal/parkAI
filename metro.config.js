const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configurazione per asset e font
config.resolver.assetExts.push(
  // Aggiungi estensioni per asset personalizzati
  'db',
  'mp3',
  'ttf',
  'obj',
  'png',
  'jpg',
  'svg'
);

// Configurazione per source maps
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

module.exports = config;
