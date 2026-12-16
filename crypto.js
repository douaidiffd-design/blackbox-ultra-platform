/* =====================================================================
   Smart ECU Platform - Crypto & Session Key Module (js/crypto.js)
   يوفر تشفيراً فعلياً للبيانات (ENC_V1:) ويدعم PlatformCrypto وAutoSessionKey
   ===================================================================== */
(() => {
    const ENVELOPE_PREFIX = "ENC_V1:";
    const PLATFORM_CONTEXT = "SmartECUPlatform::v2::CryptoGuard::2026";
    const SALT_STORAGE_KEY = "smart_ecu_crypto_salt_v1";
    const DEFAULT_FALLBACK_SALT = "SmartECU-DefaultSalt-2026";
    let cachedAesKey = null;

    function bytesToBase64(bytes) {
        let bin = "";
        const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
        for (let i = 0; i < arr.length; i++) {
            bin += String.fromCharCode(arr[i]);
        }
        return btoa(bin);
    }

    function base64ToBytes(b64) {
        const bin = atob(b64);
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
            out[i] = bin.charCodeAt(i);
        }
        return out;
    }

    function getOrCreateSaltBytes() {
        const enc = new TextEncoder();
        try {
            let b64 = localStorage.getItem(SALT_STORAGE_KEY);
            if (!b64 || b64 === "__ENC_PENDING__") {
                const raw = new Uint8Array(16);
                if (window.crypto && typeof window.crypto.getRandomValues === "function") {
                    window.crypto.getRandomValues(raw);
                } else {
                    for (let i = 0; i < 16; i++) {
                        raw[i] = (i * 29 + 73) & 0xff;
                    }
                }
                b64 = bytesToBase64(raw);
                localStorage.setItem(SALT_STORAGE_KEY, b64);
            }
            const decoded = base64ToBytes(b64);
            return decoded.length > 0 ? decoded : enc.encode(DEFAULT_FALLBACK_SALT);
        } catch (_) {
            return enc.encode(DEFAULT_FALLBACK_SALT);
        }
    }

    async function getAesKey() {
        if (cachedAesKey) return cachedAesKey;
        if (!window.crypto || !window.crypto.subtle) return null;

        let techToken = "";
        try {
            if (typeof sessionStorage !== "undefined") {
                techToken = (sessionStorage.getItem("smart_ecu_tech_token") || "").trim();
            }
        } catch (_) {}

        const originStr = (typeof window.location !== "undefined" && window.location.origin)
            ? window.location.origin
            : "local";
        const secretMaterial = `${PLATFORM_CONTEXT}|${originStr}|${techToken}`;
        const enc = new TextEncoder();

        const baseKey = await window.crypto.subtle.importKey(
            "raw",
            enc.encode(secretMaterial),
            "PBKDF2",
            false,
            ["deriveKey"]
        );

        cachedAesKey = await window.crypto.subtle.deriveKey(
            {
                name: "PBKDF2",
                salt: getOrCreateSaltBytes(),
                iterations: 100000,
                hash: "SHA-256"
            },
            baseKey,
            { name: "AES-GCM", length: 256 },
            false,
            ["encrypt", "decrypt"]
        );
        return cachedAesKey;
    }

    function fallbackCipher(plainText) {
        const enc = new TextEncoder();
        const data = enc.encode(plainText);
        const key = enc.encode(PLATFORM_CONTEXT);
        const iv = new Uint8Array(12);
        if (window.crypto && typeof window.crypto.getRandomValues === "function") {
            window.crypto.getRandomValues(iv);
        } else {
            for (let i = 0; i < 12; i++) {
                iv[i] = (i * 19 + 11) & 0xff;
            }
        }
        const cipher = new Uint8Array(data.length);
        for (let i = 0; i < data.length; i++) {
            cipher[i] = data[i] ^ key[i % key.length] ^ iv[i % iv.length];
        }
        return JSON.stringify({
            m: "fb",
            iv: bytesToBase64(iv),
            ct: bytesToBase64(cipher)
        });
    }

    function fallbackDecipher(payloadObj) {
        const enc = new TextEncoder();
        const key = enc.encode(PLATFORM_CONTEXT);
        const iv = base64ToBytes(payloadObj.iv);
        const cipher = base64ToBytes(payloadObj.ct);
        const plain = new Uint8Array(cipher.length);
        for (let i = 0; i < cipher.length; i++) {
            plain[i] = cipher[i] ^ key[i % key.length] ^ iv[i % iv.length];
        }
        return new TextDecoder().decode(plain);
    }

    function isEncrypted(val) {
        return typeof val === "string" && val.startsWith(ENVELOPE_PREFIX);
    }

    async function encryptAsync(value) {
        const plainText = typeof value === "string" ? value : JSON.stringify(value);
        if (isEncrypted(plainText)) return plainText;

        try {
            const key = await getAesKey();
            if (key) {
                const iv = new Uint8Array(12);
                window.crypto.getRandomValues(iv);
                const encoded = new TextEncoder().encode(plainText);
                const encryptedBuf = await window.crypto.subtle.encrypt(
                    { name: "AES-GCM", iv },
                    key,
                    encoded
                );
                return ENVELOPE_PREFIX + JSON.stringify({
                    m: "gcm",
                    iv: bytesToBase64(iv),
                    ct: bytesToBase64(encryptedBuf)
                });
            }
        } catch (_) {}

        return ENVELOPE_PREFIX + fallbackCipher(plainText);
    }

    async function decryptAsync(storedText) {
        if (typeof storedText !== "string") return storedText;
        if (!isEncrypted(storedText)) return storedText;

        const rawJson = storedText.slice(ENVELOPE_PREFIX.length);
        try {
            const parsed = JSON.parse(rawJson);
            if (parsed && parsed.m === "gcm") {
                const key = await getAesKey();
                if (key) {
                    const iv = base64ToBytes(parsed.iv);
                    const ct = base64ToBytes(parsed.ct);
                    const decryptedBuf = await window.crypto.subtle.decrypt(
                        { name: "AES-GCM", iv },
                        key,
                        ct
                    );
                    return new TextDecoder().decode(decryptedBuf);
                }
            } else if (parsed && parsed.m === "fb") {
                return fallbackDecipher(parsed);
            }
        } catch (_) {}

        return rawJson;
    }

    function resetKeyCache() {
        cachedAesKey = null;
    }

    const PlatformCrypto = {
        prefix: ENVELOPE_PREFIX,
        encryptAsync,
        decryptAsync,
        isEncrypted,
        resetKeyCache
    };

    const AutoSessionKey = {
        getToken() {
            try {
                if (typeof sessionStorage === "undefined") return "";
                return (sessionStorage.getItem("smart_ecu_tech_token") || "").trim();
            } catch (_) {
                return "";
            }
        },
        setToken(token) {
            try {
                if (typeof sessionStorage !== "undefined") {
                    sessionStorage.setItem("smart_ecu_tech_token", String(token || "").trim());
                }
            } catch (_) {}
            resetKeyCache();
        },
        clearToken() {
            try {
                if (typeof sessionStorage !== "undefined") {
                    sessionStorage.removeItem("smart_ecu_tech_token");
                }
            } catch (_) {}
            resetKeyCache();
        },
        encrypt: encryptAsync,
        decrypt: decryptAsync,
        isEncrypted,
        reset: resetKeyCache
    };

    window.PlatformCrypto = PlatformCrypto;
    window.AutoSessionKey = AutoSessionKey;
})();