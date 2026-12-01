"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpoFocusControlModule = void 0;
exports.getPermissionStatuses = getPermissionStatuses;
exports.getUsageAccessStatus = getUsageAccessStatus;
exports.openUsageAccessSettings = openUsageAccessSettings;
exports.getAccessibilityStatus = getAccessibilityStatus;
exports.openAccessibilitySettings = openAccessibilitySettings;
exports.getOverlayPermissionStatus = getOverlayPermissionStatus;
exports.openOverlaySettings = openOverlaySettings;
exports.getBatteryOptimizationStatus = getBatteryOptimizationStatus;
exports.getBatteryDiagnostics = getBatteryDiagnostics;
exports.openBatterySettings = openBatterySettings;
exports.openOemBatterySettings = openOemBatterySettings;
exports.getExactAlarmStatus = getExactAlarmStatus;
exports.openExactAlarmSettings = openExactAlarmSettings;
exports.getVpnStatus = getVpnStatus;
exports.requestVpnPermission = requestVpnPermission;
exports.setBlockedApplications = setBlockedApplications;
exports.startAppBlocking = startAppBlocking;
exports.stopAppBlocking = stopAppBlocking;
exports.getAppBlockingStatus = getAppBlockingStatus;
exports.getInstalledApplications = getInstalledApplications;
exports.startFocusSession = startFocusSession;
exports.stopFocusSession = stopFocusSession;
exports.pauseFocusSession = pauseFocusSession;
exports.resumeFocusSession = resumeFocusSession;
exports.getFocusSessionStatus = getFocusSessionStatus;
exports.setBlockedWebsites = setBlockedWebsites;
exports.getBlockedWebsites = getBlockedWebsites;
exports.startWebsiteBlocking = startWebsiteBlocking;
exports.stopWebsiteBlocking = stopWebsiteBlocking;
exports.getWebsiteBlockingStatus = getWebsiteBlockingStatus;
exports.getUsageBetween = getUsageBetween;
exports.getDailyUsage = getDailyUsage;
exports.getPlatformInfo = getPlatformInfo;
exports.setOverlayConfig = setOverlayConfig;
exports.getOverlayConfig = getOverlayConfig;
exports.resetOverlayConfig = resetOverlayConfig;
exports.setOverlayLayout = setOverlayLayout;
exports.getOverlayLayout = getOverlayLayout;
exports.resetOverlayLayout = resetOverlayLayout;
exports.setEmergencyPassConfig = setEmergencyPassConfig;
exports.getEmergencyPassConfig = getEmergencyPassConfig;
exports.resetEmergencyPassConfig = resetEmergencyPassConfig;
exports.getEmergencyPassStatus = getEmergencyPassStatus;
exports.activateEmergencyPass = activateEmergencyPass;
exports.cancelEmergencyPass = cancelEmergencyPass;
exports.resetEmergencyPasses = resetEmergencyPasses;
exports.grantEmergencyPasses = grantEmergencyPasses;
const ExpoFocusControlModule_1 = __importDefault(require("./ExpoFocusControlModule"));
__exportStar(require("./ExpoFocusControl.types"), exports);
// Re-export the raw module for advanced use / event subscriptions
var ExpoFocusControlModule_2 = require("./ExpoFocusControlModule");
Object.defineProperty(exports, "ExpoFocusControlModule", { enumerable: true, get: function () { return __importDefault(ExpoFocusControlModule_2).default; } });
// ── Permission API ──────────────────────────────────────────────────────
/**
 * Get all permission statuses and battery diagnostics at once.
 */
function getPermissionStatuses() {
    const raw = ExpoFocusControlModule_1.default.getPermissionStatuses();
    return {
        usageAccess: raw.usageAccess,
        accessibilityService: raw.accessibilityService,
        overlayPermission: raw.overlayPermission,
        vpnPermission: raw.vpnPermission,
        batteryOptimization: raw.batteryOptimization,
        exactAlarm: raw.exactAlarm,
        batteryDiagnostics: raw.batteryDiagnostics,
    };
}
function getUsageAccessStatus() {
    return ExpoFocusControlModule_1.default.getUsageAccessStatus();
}
function openUsageAccessSettings() {
    ExpoFocusControlModule_1.default.openUsageAccessSettings();
}
function getAccessibilityStatus() {
    return ExpoFocusControlModule_1.default.getAccessibilityStatus();
}
function openAccessibilitySettings() {
    ExpoFocusControlModule_1.default.openAccessibilitySettings();
}
function getOverlayPermissionStatus() {
    return ExpoFocusControlModule_1.default.getOverlayPermissionStatus();
}
function openOverlaySettings() {
    ExpoFocusControlModule_1.default.openOverlaySettings();
}
function getBatteryOptimizationStatus() {
    return ExpoFocusControlModule_1.default.getBatteryOptimizationStatus();
}
/**
 * Get granular background and battery diagnostics:
 * dozeExempt, backgroundRestricted, batterySaverEnabled, oemBatteryManagement, overallBackgroundReadiness.
 */
function getBatteryDiagnostics() {
    return ExpoFocusControlModule_1.default.getBatteryDiagnostics();
}
/**
 * Opens App Info / App Battery settings screen (ACTION_APPLICATION_DETAILS_SETTINGS).
 */
function openBatterySettings() {
    ExpoFocusControlModule_1.default.openBatterySettings();
}
/**
 * Attempts to open manufacturer-specific autostart/battery management (Xiaomi, Huawei, Oppo, etc.)
 * Safely falls back to App Info if the OEM intent is not supported.
 */
function openOemBatterySettings() {
    ExpoFocusControlModule_1.default.openOemBatterySettings();
}
function getExactAlarmStatus() {
    return ExpoFocusControlModule_1.default.getExactAlarmStatus();
}
function openExactAlarmSettings() {
    ExpoFocusControlModule_1.default.openExactAlarmSettings();
}
function getVpnStatus() {
    return ExpoFocusControlModule_1.default.getVpnStatus();
}
/**
 * Triggers the Android system VPN confirmation dialog if permission has not yet been granted.
 * Returns true if VPN is already authorized, false if the system prompt was opened.
 */
function requestVpnPermission() {
    return ExpoFocusControlModule_1.default.requestVpnPermission();
}
// ── App Blocking API ───────────────────────────────────────────────────
/**
 * Configure the list of application package names to block during active focus sessions.
 */
function setBlockedApplications(packageNames) {
    ExpoFocusControlModule_1.default.setBlockedApplications(packageNames);
}
/**
 * Activate application blocking. While active, AccessibilityService intercepts
 * foreground events for blocked packages and displays the native WindowManager overlay.
 */
function startAppBlocking() {
    ExpoFocusControlModule_1.default.startAppBlocking();
}
/**
 * Deactivate application blocking and immediately dismiss any visible blocking overlay.
 */
function stopAppBlocking() {
    ExpoFocusControlModule_1.default.stopAppBlocking();
}
/**
 * Retrieve current application blocking and overlay visibility status.
 */
function getAppBlockingStatus() {
    return ExpoFocusControlModule_1.default.getAppBlockingStatus();
}
/**
 * Retrieve the list of launchable applications installed on the device.
 * Useful for building application pickers and selection lists for blocking.
 *
 * @param options.includeSystemApps Whether to include pre-installed system applications. Default false.
 */
async function getInstalledApplications(options) {
    const raw = await ExpoFocusControlModule_1.default.getInstalledApplications(options?.includeSystemApps ?? false);
    return (raw ?? []);
}
// ── Focus Session API ──────────────────────────────────────────────────
/**
 * Start a timed focus session in the background.
 * Automatically spawns an ongoing Android Foreground Service with a sticky
 * countdown notification in the status bar.
 *
 * @param durationSeconds Total session duration in seconds (e.g. 1500 for 25m Pomodoro).
 * @param options Optional session name and whether to link app blocking.
 */
function startFocusSession(durationSeconds, options) {
    return ExpoFocusControlModule_1.default.startFocusSession(durationSeconds, options?.sessionName, options?.enableAppBlocking ?? true);
}
/**
 * Stop and complete the active focus session, cancelling the countdown
 * and dismissing the status bar notification.
 */
function stopFocusSession() {
    return ExpoFocusControlModule_1.default.stopFocusSession();
}
/**
 * Pause the active focus session countdown.
 */
function pauseFocusSession() {
    return ExpoFocusControlModule_1.default.pauseFocusSession();
}
/**
 * Resume a paused focus session countdown.
 */
function resumeFocusSession() {
    return ExpoFocusControlModule_1.default.resumeFocusSession();
}
/**
 * Retrieve live status of the active or last focus session.
 */
function getFocusSessionStatus() {
    return ExpoFocusControlModule_1.default.getFocusSessionStatus();
}
// ── Website & Domain Blocking API ──────────────────────────────────────
/**
 * Configure the list of website domain names to block (e.g. ['instagram.com', 'reddit.com']).
 */
function setBlockedWebsites(domains) {
    ExpoFocusControlModule_1.default.setBlockedWebsites(domains);
}
/**
 * Get the currently configured list of blocked website domains.
 */
function getBlockedWebsites() {
    return ExpoFocusControlModule_1.default.getBlockedWebsites();
}
/**
 * Start website blocking via a local DNS sinkhole VPN service.
 * Returns true if successfully started, false if VPN permission dialog needs to be accepted.
 */
function startWebsiteBlocking() {
    return ExpoFocusControlModule_1.default.startWebsiteBlocking();
}
/**
 * Stop the local DNS sinkhole VPN service and restore normal device DNS.
 */
function stopWebsiteBlocking() {
    ExpoFocusControlModule_1.default.stopWebsiteBlocking();
}
/**
 * Retrieve live status of the website blocking VPN engine.
 */
function getWebsiteBlockingStatus() {
    return ExpoFocusControlModule_1.default.getWebsiteBlockingStatus();
}
// ── Usage Stats API ─────────────────────────────────────────────────────
function getTimeRange(range) {
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    switch (range) {
        case 'today':
            return { startTime: startOfToday.getTime(), endTime: now };
        case 'yesterday': {
            const startOfYesterday = new Date(startOfToday);
            startOfYesterday.setDate(startOfYesterday.getDate() - 1);
            return { startTime: startOfYesterday.getTime(), endTime: startOfToday.getTime() };
        }
        case 'week': {
            const startOfWeek = new Date(startOfToday);
            startOfWeek.setDate(startOfWeek.getDate() - 7);
            return { startTime: startOfWeek.getTime(), endTime: now };
        }
        case 'month': {
            const startOfMonth = new Date(startOfToday);
            startOfMonth.setDate(startOfMonth.getDate() - 30);
            return { startTime: startOfMonth.getTime(), endTime: now };
        }
    }
}
/**
 * Query usage stats for a custom time range.
 */
async function getUsageBetween(startTime, endTime, options) {
    const result = await ExpoFocusControlModule_1.default.queryUsageStats(startTime, endTime, options?.excludeSelf ?? false, options?.limit ?? 0, options?.sortByUsage ?? true);
    return {
        records: (result.records ?? []),
        startTime: result.startTime,
        endTime: result.endTime,
    };
}
/**
 * Get daily usage for today, yesterday, or a preset range.
 */
async function getDailyUsage(range = 'today', options) {
    const { startTime, endTime } = getTimeRange(range);
    return getUsageBetween(startTime, endTime, options);
}
/**
 * Get platform information (OS, SDK version, etc.)
 */
function getPlatformInfo() {
    const raw = ExpoFocusControlModule_1.default.getPlatformInfo();
    return {
        platform: raw.platform,
        sdkVersion: raw.sdkVersion,
    };
}
// ── Overlay UI Customization API ─────────────────────────────────────────
/**
 * Configure the visual appearance and behavior of the native blocking overlay shield.
 * Settings persist across sessions and device reboots.
 */
function setOverlayConfig(config) {
    ExpoFocusControlModule_1.default.setOverlayConfig(config);
}
/**
 * Get the current overlay visual configuration.
 */
function getOverlayConfig() {
    return ExpoFocusControlModule_1.default.getOverlayConfig();
}
/**
 * Reset overlay customization back to default clean aesthetic.
 */
function resetOverlayConfig() {
    ExpoFocusControlModule_1.default.resetOverlayConfig();
}
/**
 * Configure a block-based layout for the native WindowManager blocking overlay.
 * Translates React Native StyleSheet-like blocks directly into native Android Views.
 * Takes priority over setOverlayConfig when active.
 *
 * @param layout Layout configuration object with blocks or serialized JSON string.
 */
function setOverlayLayout(layout) {
    const jsonStr = typeof layout === 'string' ? layout : JSON.stringify(layout);
    ExpoFocusControlModule_1.default.setOverlayLayout(jsonStr);
}
/**
 * Retrieve the current block-based layout configuration, or null if unset.
 */
function getOverlayLayout() {
    const raw = ExpoFocusControlModule_1.default.getOverlayLayout();
    if (!raw)
        return null;
    try {
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
}
/**
 * Reset block-based layout, reverting overlay to the setOverlayConfig or default theme.
 */
function resetOverlayLayout() {
    ExpoFocusControlModule_1.default.resetOverlayLayout();
}
// ── Emergency Pass / Grace Period API ────────────────────────────────────
/**
 * Configure emergency pass rules (duration, daily limits, cooldown, button appearance).
 * Automatically resets remaining pass counts at midnight each day.
 */
function setEmergencyPassConfig(config) {
    ExpoFocusControlModule_1.default.setEmergencyPassConfig(config);
}
/**
 * Get current emergency pass configuration.
 */
function getEmergencyPassConfig() {
    return ExpoFocusControlModule_1.default.getEmergencyPassConfig();
}
/**
 * Reset emergency pass configuration back to defaults.
 */
function resetEmergencyPassConfig() {
    ExpoFocusControlModule_1.default.resetEmergencyPassConfig();
}
/**
 * Get live status of emergency passes (remaining passes today, active pass timer, cooldown status).
 * @param packageName Optional package name to check if it specifically is currently in grace period.
 */
function getEmergencyPassStatus(packageName) {
    return ExpoFocusControlModule_1.default.getEmergencyPassStatus(packageName);
}
/**
 * Programmatically activate an emergency pass for a package.
 * Decrements daily pass count, unlocks the app for the specified minutes, and dismisses any active overlay.
 * @param packageName Optional package name to unlock. If omitted, unlocks whatever app the user is opening.
 * @param customMinutes Optional custom duration in minutes. If omitted, uses the configured durationMinutes.
 */
function activateEmergencyPass(packageName, customMinutes) {
    return ExpoFocusControlModule_1.default.activateEmergencyPass(packageName, customMinutes);
}
/**
 * Manually cancel an active emergency pass early and restore blocking.
 */
function cancelEmergencyPass() {
    ExpoFocusControlModule_1.default.cancelEmergencyPass();
}
/**
 * Manually reset remaining emergency passes back to the daily limit.
 */
function resetEmergencyPasses() {
    ExpoFocusControlModule_1.default.resetEmergencyPasses();
}
/**
 * Grant extra bonus emergency passes for today.
 * @param count Number of additional passes to add to today's remaining allowance.
 */
function grantEmergencyPasses(count) {
    ExpoFocusControlModule_1.default.grantEmergencyPasses(count);
}
//# sourceMappingURL=index.js.map