import { ConfigPlugin } from 'expo/config-plugins';
/**
 * Plugin configuration options for expo-focus-control.
 */
export interface FocusControlPluginConfig {
    android?: AndroidConfig;
    ios?: IosConfig;
}
export interface AndroidConfig {
    /** Enable UsageStatsManager access. Default: true */
    usageStats?: boolean;
    /** Enable AccessibilityService for app blocking. Default: false */
    accessibilityBlocking?: boolean;
    /** Enable SYSTEM_ALERT_WINDOW overlay. Default: false */
    overlay?: boolean;
    /** Enable VPN-based website blocking. Default: false */
    websiteBlocking?: boolean;
    /** Enable focus session foreground service. Default: false */
    focusForegroundService?: boolean;
    /** Enable SCHEDULE_EXACT_ALARM permission. Default: false */
    exactAlarms?: boolean;
    /** Enable boot receiver for restoring schedules. Default: false */
    bootReceiver?: boolean;
    /** Request battery optimization exemption. Default: false */
    batteryOptimizationExemption?: boolean;
    /** Package visibility configuration */
    packageVisibility?: PackageVisibilityConfig;
}
export interface PackageVisibilityConfig {
    /** 'all' uses QUERY_ALL_PACKAGES (rarely approved), 'selected' uses <queries>. Default: 'selected' */
    mode?: 'all' | 'selected';
    /** Specific package names to include in <queries>. Only used when mode is 'selected'. */
    packages?: string[];
}
export interface IosConfig {
    /** Enable Family Controls framework. Default: false */
    familyControls?: boolean;
    /** Enable Device Activity monitoring. Default: false */
    deviceActivity?: boolean;
    /** Enable Managed Settings. Default: false */
    managedSettings?: boolean;
}
export declare const ANDROID_DEFAULTS: Required<Omit<AndroidConfig, 'packageVisibility'>> & {
    packageVisibility: Required<PackageVisibilityConfig>;
};
export declare const IOS_DEFAULTS: Required<IosConfig>;
export declare function validateConfig(config: FocusControlPluginConfig): {
    android: typeof ANDROID_DEFAULTS;
    ios: typeof IOS_DEFAULTS;
};
declare const _default: ConfigPlugin<void | FocusControlPluginConfig>;
export default _default;
//# sourceMappingURL=index.d.ts.map