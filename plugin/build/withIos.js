"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withIos = void 0;
const config_plugins_1 = require("expo/config-plugins");
/**
 * Applies iOS configuration for Screen Time frameworks.
 *
 * NOTE: Full Screen Time integration requires:
 * 1. Family Controls entitlement (approved by Apple)
 * 2. App extension targets (DeviceActivityMonitor, ShieldConfiguration, etc.)
 * 3. These extensions cannot be configured through config plugins alone
 *    and require manual Xcode project configuration.
 *
 * This plugin sets up the entitlements and Info.plist entries that CAN be
 * configured automatically. The extension targets must be added manually.
 */
const withIos = (config, iosConfig) => {
    // Add entitlements for Family Controls if enabled
    if (iosConfig.familyControls) {
        config = (0, config_plugins_1.withEntitlementsPlist)(config, (config) => {
            config.modResults['com.apple.developer.family-controls.application'] = true;
            return config;
        });
        config = (0, config_plugins_1.withInfoPlist)(config, (config) => {
            // Add usage description for Family Controls
            if (!config.modResults.NSFamilyControlsUsageDescription) {
                config.modResults.NSFamilyControlsUsageDescription =
                    'This app uses Screen Time to help you manage app usage and focus sessions.';
            }
            return config;
        });
    }
    return config;
};
exports.withIos = withIos;
//# sourceMappingURL=withIos.js.map