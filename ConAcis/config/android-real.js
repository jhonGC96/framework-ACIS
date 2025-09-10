import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

export const device = {
    platformName: "Android",
    maxInstances: 1,
    'appium:platformVersion': "9",
    'appium:app': join(dirname(fileURLToPath(import.meta.url)), "../bin/AndroidWebView.apk"),
    'appium:deviceName': ".*",
    'appium:chromedriverExecutableDir': process.env.CHROME_DRIVER_DIR,
    'appium:autoWebview': true,
    'sauce:options': { "appiumVersion": "1.16.0" }
};

export const config = configBuild(baseConfig, {
    capabilities: [device],
}, process.env.GRID_USER ? {} : {
    port: 4723,
    services: ['appium']
});
