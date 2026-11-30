module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Reanimated 4 ile birlikte worklets eklentisi kullanılır ve her zaman en sonda olmalıdır
    'react-native-worklets/plugin',
  ],
};
