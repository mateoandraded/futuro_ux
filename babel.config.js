module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Reanimated v4 moved its babel plugin into react-native-worklets.
    // It must remain the LAST plugin in the list.
    plugins: ['react-native-worklets/plugin'],
  };
};
