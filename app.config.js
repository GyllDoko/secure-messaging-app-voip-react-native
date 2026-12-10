const fs = require('fs');
const path = require('path');

const { expo: appJson } = require('./app.json');

const optionalNativeConfigFiles = {
  ios: './GoogleService-Info.plist',
  android: './google-services.json',
};

const hasFile = (relativePath) =>
  fs.existsSync(path.join(__dirname, relativePath));

module.exports = () => {
  const config = {
    ...appJson,
    ios: {
      ...appJson.ios,
    },
    android: {
      ...appJson.android,
    },
  };

  if (hasFile(optionalNativeConfigFiles.ios)) {
    config.ios.googleServicesFile = optionalNativeConfigFiles.ios;
  }

  if (hasFile(optionalNativeConfigFiles.android)) {
    config.android.googleServicesFile = optionalNativeConfigFiles.android;
  }

  return config;
};
