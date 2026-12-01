"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IOS_DEFAULTS = exports.ANDROID_DEFAULTS = void 0;
exports.validateConfig = validateConfig;
const config_plugins_1 = require("expo/config-plugins");
const withAndroid_1 = require("./withAndroid");
const withIos_1 = require("./withIos");
const pkg = require('../../package.json');
exports.ANDROID_DEFAULTS = {
    usageStats: true,
    accessibilityBlocking: false,
    overlay: false,
    websiteBlocking: false,
    focusForegroundService: false,
    exactAlarms: false,
    bootReceiver: false,
    batteryOptimizationExemption: false,
    packageVisibility: {
        mode: 'selected',
        packages: [],
    },
};
exports.IOS_DEFAULTS = {
    familyControls: false,
    deviceActivity: false,
    managedSettings: false,
};
function validateConfig(config) {
    const android = { ...exports.ANDROID_DEFAULTS };
    const ios = { ...exports.IOS_DEFAULTS };
    if (config.android) {
        const ac = config.android;
        const validAndroidKeys = new Set(Object.keys(exports.ANDROID_DEFAULTS));
        for (const key of Object.keys(ac)) {
            if (!validAndroidKeys.has(key)) {
                throw new Error(`[expo-focus-control] Invalid android config key: "${key}". Valid keys: ${[...validAndroidKeys].join(', ')}`);
            }
        }
        if (ac.usageStats !== undefined) {
            if (typeof ac.usageStats !== 'boolean')
                throw new Error('[expo-focus-control] android.usageStats must be a boolean');
            android.usageStats = ac.usageStats;
        }
        if (ac.accessibilityBlocking !== undefined) {
            if (typeof ac.accessibilityBlocking !== 'boolean')
                throw new Error('[expo-focus-control] android.accessibilityBlocking must be a boolean');
            android.accessibilityBlocking = ac.accessibilityBlocking;
        }
        if (ac.overlay !== undefined) {
            if (typeof ac.overlay !== 'boolean')
                throw new Error('[expo-focus-control] android.overlay must be a boolean');
            android.overlay = ac.overlay;
        }
        if (ac.websiteBlocking !== undefined) {
            if (typeof ac.websiteBlocking !== 'boolean')
                throw new Error('[expo-focus-control] android.websiteBlocking must be a boolean');
            android.websiteBlocking = ac.websiteBlocking;
        }
        if (ac.focusForegroundService !== undefined) {
            if (typeof ac.focusForegroundService !== 'boolean')
                throw new Error('[expo-focus-control] android.focusForegroundService must be a boolean');
            android.focusForegroundService = ac.focusForegroundService;
        }
        if (ac.exactAlarms !== undefined) {
            if (typeof ac.exactAlarms !== 'boolean')
                throw new Error('[expo-focus-control] android.exactAlarms must be a boolean');
            android.exactAlarms = ac.exactAlarms;
        }
        if (ac.bootReceiver !== undefined) {
            if (typeof ac.bootReceiver !== 'boolean')
                throw new Error('[expo-focus-control] android.bootReceiver must be a boolean');
            android.bootReceiver = ac.bootReceiver;
        }
        if (ac.batteryOptimizationExemption !== undefined) {
            if (typeof ac.batteryOptimizationExemption !== 'boolean')
                throw new Error('[expo-focus-control] android.batteryOptimizationExemption must be a boolean');
            android.batteryOptimizationExemption = ac.batteryOptimizationExemption;
        }
        if (ac.packageVisibility !== undefined) {
            const pv = ac.packageVisibility;
            if (typeof pv !== 'object' || pv === null) {
                throw new Error('[expo-focus-control] android.packageVisibility must be an object');
            }
            if (pv.mode !== undefined) {
                if (pv.mode !== 'all' && pv.mode !== 'selected') {
                    throw new Error('[expo-focus-control] android.packageVisibility.mode must be "all" or "selected"');
                }
                android.packageVisibility.mode = pv.mode;
                if (pv.mode === 'all') {
                    console.warn('[expo-focus-control] WARNING: QUERY_ALL_PACKAGES requires Google Play approval. ' +
                        'Most apps should use mode "selected" with specific package names.');
                }
            }
            if (pv.packages !== undefined) {
                if (!Array.isArray(pv.packages) || !pv.packages.every((p) => typeof p === 'string')) {
                    throw new Error('[expo-focus-control] android.packageVisibility.packages must be an array of strings');
                }
                android.packageVisibility.packages = pv.packages;
            }
        }
    }
    if (config.ios) {
        const ic = config.ios;
        const validIosKeys = new Set(Object.keys(exports.IOS_DEFAULTS));
        for (const key of Object.keys(ic)) {
            if (!validIosKeys.has(key)) {
                throw new Error(`[expo-focus-control] Invalid ios config key: "${key}". Valid keys: ${[...validIosKeys].join(', ')}`);
            }
        }
        if (ic.familyControls !== undefined) {
            if (typeof ic.familyControls !== 'boolean')
                throw new Error('[expo-focus-control] ios.familyControls must be a boolean');
            ios.familyControls = ic.familyControls;
        }
        if (ic.deviceActivity !== undefined) {
            if (typeof ic.deviceActivity !== 'boolean')
                throw new Error('[expo-focus-control] ios.deviceActivity must be a boolean');
            ios.deviceActivity = ic.deviceActivity;
        }
        if (ic.managedSettings !== undefined) {
            if (typeof ic.managedSettings !== 'boolean')
                throw new Error('[expo-focus-control] ios.managedSettings must be a boolean');
            ios.managedSettings = ic.managedSettings;
        }
    }
    return { android, ios };
}
const withFocusControl = (config, props = {}) => {
    const validated = validateConfig(props ?? {});
    config = (0, withAndroid_1.withAndroid)(config, validated.android);
    config = (0, withIos_1.withIos)(config, validated.ios);
    return config;
};
exports.default = (0, config_plugins_1.createRunOncePlugin)(withFocusControl, pkg.name, pkg.version);
//# sourceMappingURL=index.js.map