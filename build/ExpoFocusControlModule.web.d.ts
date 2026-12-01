import { NativeModule } from 'expo';
import { AppBlockingStatus, BatteryDiagnostics, EmergencyPassActivationResult, EmergencyPassConfig, EmergencyPassStatus, ExpoFocusControlModuleEvents, FocusSessionStatus, OverlayConfig, WebsiteBlockingStatus } from './ExpoFocusControl.types';
declare class ExpoFocusControlModule extends NativeModule<ExpoFocusControlModuleEvents> {
    getPermissionStatuses(): {
        usageAccess: string;
        accessibilityService: string;
        overlayPermission: string;
        vpnPermission: string;
        batteryOptimization: string;
        exactAlarm: string;
        batteryDiagnostics: {
            dozeExempt: boolean;
            backgroundRestricted: boolean;
            batterySaverEnabled: boolean;
            oemBatteryManagement: string;
            overallBackgroundReadiness: "READY";
        };
    };
    getUsageAccessStatus(): string;
    openUsageAccessSettings(): void;
    getAccessibilityStatus(): string;
    openAccessibilitySettings(): void;
    getOverlayPermissionStatus(): string;
    openOverlaySettings(): void;
    getBatteryOptimizationStatus(): string;
    getBatteryDiagnostics(): BatteryDiagnostics;
    openBatterySettings(): void;
    openOemBatterySettings(): void;
    getExactAlarmStatus(): string;
    openExactAlarmSettings(): void;
    getVpnStatus(): string;
    requestVpnPermission(): boolean;
    setBlockedApplications(_packages: string[]): void;
    startAppBlocking(): void;
    stopAppBlocking(): void;
    getAppBlockingStatus(): AppBlockingStatus;
    getInstalledApplications(_includeSystemApps?: boolean): Promise<never[]>;
    setOverlayConfig(_config: OverlayConfig): void;
    getOverlayConfig(): OverlayConfig;
    resetOverlayConfig(): void;
    setOverlayLayout(_layoutJson: string): void;
    getOverlayLayout(): string | null;
    resetOverlayLayout(): void;
    setEmergencyPassConfig(_config: EmergencyPassConfig): void;
    getEmergencyPassConfig(): EmergencyPassConfig;
    resetEmergencyPassConfig(): void;
    getEmergencyPassStatus(_packageName?: string): EmergencyPassStatus;
    activateEmergencyPass(_packageName?: string, _customMinutes?: number): EmergencyPassActivationResult;
    cancelEmergencyPass(): void;
    resetEmergencyPasses(): void;
    grantEmergencyPasses(_count: number): void;
    startFocusSession(durationSeconds: number, sessionName?: string, enableAppBlocking?: boolean): FocusSessionStatus;
    stopFocusSession(): FocusSessionStatus;
    pauseFocusSession(): FocusSessionStatus;
    resumeFocusSession(): FocusSessionStatus;
    getFocusSessionStatus(): FocusSessionStatus;
    setBlockedWebsites(_domains: string[]): void;
    getBlockedWebsites(): string[];
    startWebsiteBlocking(): boolean;
    stopWebsiteBlocking(): void;
    getWebsiteBlockingStatus(): WebsiteBlockingStatus;
    queryUsageStats(): Promise<{
        records: never[];
        startTime: number;
        endTime: number;
    }>;
    getPlatformInfo(): {
        platform: string;
        sdkVersion: number;
    };
}
declare const _default: ExpoFocusControlModule;
export default _default;
//# sourceMappingURL=ExpoFocusControlModule.web.d.ts.map