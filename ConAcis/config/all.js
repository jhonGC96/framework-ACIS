import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';

import * as android from './android.js';
import * as ios from './ios.js';
import * as browser from './browser.js';

export const config = configBuild(baseConfig, {
    capabilities: [
        ...browser.all, android.device, ios.device
    ],
}, process.env.GRID_USER ? {} : {
    port: 4723,
    services: ['appium']
});
