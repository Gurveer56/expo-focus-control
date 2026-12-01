import { ConfigPlugin, AndroidConfig } from 'expo/config-plugins';
import type { AndroidConfig as FocusAndroidConfig } from './index';
export type ValidatedAndroidConfig = Required<Omit<FocusAndroidConfig, 'packageVisibility'>> & {
    packageVisibility: {
        mode: 'all' | 'selected';
        packages: string[];
    };
};
/**
 * Pure function that modifies an AndroidManifest object in-place according to the
 * validated configuration. Exported for direct unit testing without Expo file I/O.
 */
export declare function modifyAndroidManifest(manifest: AndroidConfig.Manifest.AndroidManifest, androidConfig: ValidatedAndroidConfig): AndroidConfig.Manifest.AndroidManifest;
/**
 * Applies Android manifest modifications based on enabled features.
 * Each feature conditionally adds only its required permissions and services.
 * Disabled features do not add any declarations.
 */
export declare const withAndroid: ConfigPlugin<ValidatedAndroidConfig>;
//# sourceMappingURL=withAndroid.d.ts.map