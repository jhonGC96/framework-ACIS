import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const deviceCapabilities = {
    platformName: 'iOS',
    'appium:platformVersion': '15',
    'appium:deviceName': 'iPhone XS Simulator',
    'appium:appiumVersion': '2.0.0',
    'appium:automationName': 'XCUITest',
    'appium:orientation': 'PORTRAIT'
};

export const web = {
    ...deviceCapabilities,
    browserName: 'safari',
}

export const device = {
    ...deviceCapabilities,
    'appium:app': join(dirname(fileURLToPath(import.meta.url)), '../bin/WebViewLoader.app.zip'),
    'appium:autoWebview': true,
};

export const config = configBuild(baseConfig, {
    capabilities: [device, web],
}, process.env.GRID_USER ? {} : {
    port: 4723,
    services: ['appium']
});
