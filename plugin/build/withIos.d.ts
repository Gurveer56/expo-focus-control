import { ConfigPlugin } from 'expo/config-plugins';
import type { IosConfig as FocusIosConfig } from './index';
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
export declare const withIos: ConfigPlugin<Required<FocusIosConfig>>;
//# sourceMappingURL=withIos.d.ts.map