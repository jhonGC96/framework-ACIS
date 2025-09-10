import {configBuild} from '@testing/wdio-config';
import {config as baseConfig} from './base.conf.js';

export const chrome = {browserName: 'chrome'};
export const firefox = {browserName: 'firefox'};
export const edge = {browserName: 'MicrosoftEdge'};
export const safari = {browserName: 'safari', browserVersion: "13.0"};

export const all = [chrome];

export const config = configBuild(baseConfig, {
    capabilities: all
});
