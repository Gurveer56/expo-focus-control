export * from './ExpoFocusControl.types';
import type { AccessibilityStatus, AppBlockingStatus, BatteryDiagnostics, EmergencyPassActivationResult, EmergencyPassConfig, EmergencyPassStatus, FocusSessionOptions, FocusSessionStatus, InstalledApp, InstalledAppsOptions, OverlayConfig, OverlayLayoutConfig, PermissionStatus, PermissionStatuses, UsageQueryOptions, UsageQueryResult, UsageTimeRange, WebsiteBlockingStatus } from './ExpoFocusControl.types';
export { default as ExpoFocusControlModule } from './ExpoFocusControlModule';
/**
 * Get all permission statuses and battery diagnostics at once.
 */
export declare function getPermissionStatuses(): PermissionStatuses;
export declare function getUsageAccessStatus(): PermissionStatus;
export declare function openUsageAccessSettings(): void;
export declare function getAccessibilityStatus(): AccessibilityStatus;
export declare function openAccessibilitySettings(): void;
export declare function getOverlayPermissionStatus(): PermissionStatus;
export declare function openOverlaySettings(): void;
export declare function getBatteryOptimizationStatus(): PermissionStatus;
/**
 * Get granular background and battery diagnostics:
 * dozeExempt, backgroundRestricted, batterySaverEnabled, oemBatteryManagement, overallBackgroundReadiness.
 */
export declare function getBatteryDiagnostics(): BatteryDiagnostics;
/**
 * Opens App Info / App Battery settings screen (ACTION_APPLICATION_DETAILS_SETTINGS).
 */
export declare function openBatterySettings(): void;
/**
 * Attempts to open manufacturer-specific autostart/battery management (Xiaomi, Huawei, Oppo, etc.)
 * Safely falls back to App Info if the OEM intent is not supported.
 */
export declare function openOemBatterySettings(): void;
export declare function getExactAlarmStatus(): PermissionStatus;
export declare function openExactAlarmSettings(): void;
export declare function getVpnStatus(): PermissionStatus;
/**
 * Triggers the Android system VPN confirmation dialog if permission has not yet been granted.
 * Returns true if VPN is already authorized, false if the system prompt was opened.
 */
export declare function requestVpnPermission(): boolean;
/**
 * Configure the list of application package names to block during active focus sessions.
 */
export declare function setBlockedApplications(packageNames: string[]): void;
/**
 * Activate application blocking. While active, AccessibilityService intercepts
 * foreground events for blocked packages and displays the native WindowManager overlay.
 */
export declare function startAppBlocking(): void;
/**
 * Deactivate application blocking and immediately dismiss any visible blocking overlay.
 */
export declare function stopAppBlocking(): void;
/**
 * Retrieve current application blocking and overlay visibility status.
 */
export declare function getAppBlockingStatus(): AppBlockingStatus;
/**
 * Retrieve the list of launchable applications installed on the device.
 * Useful for building application pickers and selection lists for blocking.
 *
 * @param options.includeSystemApps Whether to include pre-installed system applications. Default false.
 */
export declare function getInstalledApplications(options?: InstalledAppsOptions): Promise<InstalledApp[]>;
/**
 * Start a timed focus session in the background.
 * Automatically spawns an ongoing Android Foreground Service with a sticky
 * countdown notification in the status bar.
 *
 * @param durationSeconds Total session duration in seconds (e.g. 1500 for 25m Pomodoro).
 * @param options Optional session name and whether to link app blocking.
 */
export declare function startFocusSession(durationSeconds: number, options?: FocusSessionOptions): FocusSessionStatus;
/**
 * Stop and complete the active focus session, cancelling the countdown
 * and dismissing the status bar notification.
 */
export declare function stopFocusSession(): FocusSessionStatus;
/**
 * Pause the active focus session countdown.
 */
export declare function pauseFocusSession(): FocusSessionStatus;
/**
 * Resume a paused focus session countdown.
 */
export declare function resumeFocusSession(): FocusSessionStatus;
/**
 * Retrieve live status of the active or last focus session.
 */
export declare function getFocusSessionStatus(): FocusSessionStatus;
/**
 * Configure the list of website domain names to block (e.g. ['instagram.com', 'reddit.com']).
 */
export declare function setBlockedWebsites(domains: string[]): void;
/**
 * Get the currently configured list of blocked website domains.
 */
export declare function getBlockedWebsites(): string[];
/**
 * Start website blocking via a local DNS sinkhole VPN service.
 * Returns true if successfully started, false if VPN permission dialog needs to be accepted.
 */
export declare function startWebsiteBlocking(): boolean;
/**
 * Stop the local DNS sinkhole VPN service and restore normal device DNS.
 */
export declare function stopWebsiteBlocking(): void;
/**
 * Retrieve live status of the website blocking VPN engine.
 */
export declare function getWebsiteBlockingStatus(): WebsiteBlockingStatus;
/**
 * Query usage stats for a custom time range.
 */
export declare function getUsageBetween(startTime: number, endTime: number, options?: Omit<UsageQueryOptions, 'startTime' | 'endTime'>): Promise<UsageQueryResult>;
/**
 * Get daily usage for today, yesterday, or a preset range.
 */
export declare function getDailyUsage(range?: UsageTimeRange, options?: Omit<UsageQueryOptions, 'startTime' | 'endTime'>): Promise<UsageQueryResult>;
/**
 * Get platform information (OS, SDK version, etc.)
 */
export declare function getPlatformInfo(): {
    platform: string;
    sdkVersion: number;
};
/**
 * Configure the visual appearance and behavior of the native blocking overlay shield.
 * Settings persist across sessions and device reboots.
 */
export declare function setOverlayConfig(config: OverlayConfig): void;
/**
 * Get the current overlay visual configuration.
 */
export declare function getOverlayConfig(): OverlayConfig;
/**
 * Reset overlay customization back to default clean aesthetic.
 */
export declare function resetOverlayConfig(): void;
/**
 * Configure a block-based layout for the native WindowManager blocking overlay.
 * Translates React Native StyleSheet-like blocks directly into native Android Views.
 * Takes priority over setOverlayConfig when active.
 *
 * @param layout Layout configuration object with blocks or serialized JSON string.
 */
export declare function setOverlayLayout(layout: OverlayLayoutConfig | string): void;
/**
 * Retrieve the current block-based layout configuration, or null if unset.
 */
export declare function getOverlayLayout(): OverlayLayoutConfig | null;
/**
 * Reset block-based layout, reverting overlay to the setOverlayConfig or default theme.
 */
export declare function resetOverlayLayout(): void;
/**
 * Configure emergency pass rules (duration, daily limits, cooldown, button appearance).
 * Automatically resets remaining pass counts at midnight each day.
 */
export declare function setEmergencyPassConfig(config: EmergencyPassConfig): void;
/**
 * Get current emergency pass configuration.
 */
export declare function getEmergencyPassConfig(): EmergencyPassConfig;
/**
 * Reset emergency pass configuration back to defaults.
 */
export declare function resetEmergencyPassConfig(): void;
/**
 * Get live status of emergency passes (remaining passes today, active pass timer, cooldown status).
 * @param packageName Optional package name to check if it specifically is currently in grace period.
 */
export declare function getEmergencyPassStatus(packageName?: string): EmergencyPassStatus;
/**
 * Programmatically activate an emergency pass for a package.
 * Decrements daily pass count, unlocks the app for the specified minutes, and dismisses any active overlay.
 * @param packageName Optional package name to unlock. If omitted, unlocks whatever app the user is opening.
 * @param customMinutes Optional custom duration in minutes. If omitted, uses the configured durationMinutes.
 */
export declare function activateEmergencyPass(packageName?: string, customMinutes?: number): EmergencyPassActivationResult;
/**
 * Manually cancel an active emergency pass early and restore blocking.
 */
export declare function cancelEmergencyPass(): void;
/**
 * Manually reset remaining emergency passes back to the daily limit.
 */
export declare function resetEmergencyPasses(): void;
/**
 * Grant extra bonus emergency passes for today.
 * @param count Number of additional passes to add to today's remaining allowance.
 */
export declare function grantEmergencyPasses(count: number): void;
//# sourceMappingURL=index.d.ts.map