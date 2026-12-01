"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const expo_1 = require("expo");
class ExpoFocusControlModule extends expo_1.NativeModule {
    getPermissionStatuses() {
        return {
            usageAccess: 'unavailable',
            accessibilityService: 'UNAVAILABLE',
            overlayPermission: 'unavailable',
            vpnPermission: 'unavailable',
            batteryOptimization: 'unavailable',
            exactAlarm: 'unavailable',
            batteryDiagnostics: {
                dozeExempt: false,
                backgroundRestricted: false,
                batterySaverEnabled: false,
                oemBatteryManagement: 'UNKNOWN',
                overallBackgroundReadiness: 'READY',
            },
        };
    }
    getUsageAccessStatus() { return 'unavailable'; }
    openUsageAccessSettings() { }
    getAccessibilityStatus() { return 'UNAVAILABLE'; }
    openAccessibilitySettings() { }
    getOverlayPermissionStatus() { return 'unavailable'; }
    openOverlaySettings() { }
    getBatteryOptimizationStatus() { return 'unavailable'; }
    getBatteryDiagnostics() {
        return {
            dozeExempt: false,
            backgroundRestricted: false,
            batterySaverEnabled: false,
            oemBatteryManagement: 'UNKNOWN',
            overallBackgroundReadiness: 'READY',
        };
    }
    openBatterySettings() { }
    openOemBatterySettings() { }
    getExactAlarmStatus() { return 'unavailable'; }
    openExactAlarmSettings() { }
    getVpnStatus() { return 'unavailable'; }
    requestVpnPermission() { return false; }
    // App Blocking stubs
    setBlockedApplications(_packages) { }
    startAppBlocking() { }
    stopAppBlocking() { }
    getAppBlockingStatus() {
        return {
            isBlockingActive: false,
            blockedApplications: [],
            overlayShowing: false,
        };
    }
    async getInstalledApplications(_includeSystemApps = false) {
        return [];
    }
    setOverlayConfig(_config) { }
    getOverlayConfig() { return {}; }
    resetOverlayConfig() { }
    setOverlayLayout(_layoutJson) { }
    getOverlayLayout() { return null; }
    resetOverlayLayout() { }
    // Emergency Pass stubs
    setEmergencyPassConfig(_config) { }
    getEmergencyPassConfig() { return {}; }
    resetEmergencyPassConfig() { }
    getEmergencyPassStatus(_packageName) {
        return {
            enabled: false,
            dailyLimit: 3,
            remainingPasses: 3,
            usedPassesToday: 0,
            durationMinutes: 5,
            isPassActive: false,
            activePackage: null,
            expiresAt: null,
            remainingSeconds: 0,
            isInCooldown: false,
            cooldownUntil: null,
            cooldownRemainingSeconds: 0,
        };
    }
    activateEmergencyPass(_packageName, _customMinutes) {
        return { success: false, error: 'UNSUPPORTED_PLATFORM', message: 'Emergency pass is not supported on web.' };
    }
    cancelEmergencyPass() { }
    resetEmergencyPasses() { }
    grantEmergencyPasses(_count) { }
    // Focus Session & Website Blocking stubs
    startFocusSession(durationSeconds, sessionName, enableAppBlocking) {
        return {
            isActive: false,
            isPaused: false,
            sessionName: sessionName ?? 'Focus Session',
            durationSeconds,
            remainingSeconds: durationSeconds,
            elapsedSeconds: 0,
            autoAppBlocking: enableAppBlocking ?? true,
        };
    }
    stopFocusSession() {
        return {
            isActive: false,
            isPaused: false,
            sessionName: 'Focus Session',
            durationSeconds: 0,
            remainingSeconds: 0,
            elapsedSeconds: 0,
            autoAppBlocking: true,
        };
    }
    pauseFocusSession() {
        return {
            isActive: false,
            isPaused: false,
            sessionName: 'Focus Session',
            durationSeconds: 0,
            remainingSeconds: 0,
            elapsedSeconds: 0,
            autoAppBlocking: true,
        };
    }
    resumeFocusSession() {
        return {
            isActive: false,
            isPaused: false,
            sessionName: 'Focus Session',
            durationSeconds: 0,
            remainingSeconds: 0,
            elapsedSeconds: 0,
            autoAppBlocking: true,
        };
    }
    getFocusSessionStatus() {
        return {
            isActive: false,
            isPaused: false,
            sessionName: 'Focus Session',
            durationSeconds: 0,
            remainingSeconds: 0,
            elapsedSeconds: 0,
            autoAppBlocking: true,
        };
    }
    setBlockedWebsites(_domains) { }
    getBlockedWebsites() { return []; }
    startWebsiteBlocking() { return false; }
    stopWebsiteBlocking() { }
    getWebsiteBlockingStatus() {
        return {
            isActive: false,
            blockedWebsites: [],
            vpnServiceRunning: false,
        };
    }
    async queryUsageStats() {
        return { records: [], startTime: 0, endTime: 0 };
    }
    getPlatformInfo() {
        return { platform: 'web', sdkVersion: 0 };
    }
}
exports.default = (0, expo_1.registerWebModule)(ExpoFocusControlModule, 'ExpoFocusControl');
//# sourceMappingURL=ExpoFocusControlModule.web.js.map