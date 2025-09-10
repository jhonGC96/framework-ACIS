import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const deviceCapabilities = {
    platformName: 'Android',
    'appium:platformVersion': '10.0',
    'appium:deviceName': 'Samsung Galaxy Tab Active 2 GoogleAPI Emulator',
    'appium:automationName': 'UiAutomator2',
    'sauce:options': {
        appiumVersion: '1.16.0'
    }
}

export const web = {
    ...deviceCapabilities,
    browserName: 'Chrome'
};

export const device = {
    ...deviceCapabilities,
    'appium:autoWebview': true,
    'appium:app': join(dirname(fileURLToPath(import.meta.url)), '../bin/AndroidWebView.apk')
};

export const config = configBuild(baseConfig, {
    capabilities: [device, web],
}, process.env.GRID_USER ? {} : {
    port: 4723,
    services: ['appium']
});
