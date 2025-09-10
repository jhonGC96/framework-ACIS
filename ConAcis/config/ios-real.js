import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

export const device = {
    platformName: 'iOS',
    'appium:deviceName': '.*',
    'appium:orientation': 'PORTRAIT',
    'appium:platformVersion': '15',
    'appium:automationName': 'XCUITest',
    'appium:app': join(dirname(fileURLToPath(import.meta.url)), '../bin/WebViewLoader.app.zip'),
    'appium:autoWebview': true,
    maxInstances: 1,
    'sauce:options': { 'appiumVersion': '2.0.0' }
};

export const config = configBuild(baseConfig, {
    capabilities: [device],
}, process.env.GRID_USER ? {} : {
    port: 4723,
    services: ['appium']
});
