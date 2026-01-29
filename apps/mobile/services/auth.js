import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'athlete_forge_session_token';

export const BiometricAuth = {
    // 1. Check if hardware supports biometrics
    checkSupport: async () => {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        return hasHardware && isEnrolled;
    },

    // 2. Authenticate and retrieve token
    loginWithBiometrics: async () => {
        try {
            const isSupported = await BiometricAuth.checkSupport();
            if (!isSupported) return null;

            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: 'Login to Athlete Forge',
                fallbackLabel: 'Use Passcode',
            });

            if (result.success) {
                // Retrieve token from SecureStore
                const token = await SecureStore.getItemAsync(TOKEN_KEY);
                return token;
            }
            return null;
        } catch (error) {
            console.error('Biometric Auth Error:', error);
            return null;
        }
    },

    // 3. Save token (after successful email/pass login)
    saveSession: async (token) => {
        try {
            await SecureStore.setItemAsync(TOKEN_KEY, token);
            return true;
        } catch (error) {
            console.error("Secure Store Error:", error);
            return false;
        }
    },

    // 4. Clear session
    clearSession: async () => {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
};
