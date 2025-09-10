import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';

import android from './android-real.js';
import ios from './ios-real.js';

export const config = configBuild(baseConfig, {
    capabilities: [
        android.device,
        ios.device,
    ],
}, process.env.GRID_USER ? {} : {
    port: 4723,
    services: ['appium']
});
