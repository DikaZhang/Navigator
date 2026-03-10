/**
 * 加密工具模块 - 基于 Web Crypto API
 * PBKDF2 (150000次, SHA-256) 派生密钥 → AES-GCM (256位)
 */
'use strict';

const CryptoUtil = (() => {
    const ENC = new TextEncoder();
    const DEC = new TextDecoder();

    async function deriveKey(password, salt) {
        const km = await crypto.subtle.importKey(
            'raw', ENC.encode(password), { name: 'PBKDF2' }, false, ['deriveKey']
        );
        return crypto.subtle.deriveKey(
            { name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' },
            km, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
        );
    }

    /**
     * 加密：返回 base64 字符串（包含 salt + iv + 密文）
     */
    async function encrypt(password, plaintext) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveKey(password, salt);
        const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, ENC.encode(plaintext));
        const buf = new Uint8Array(28 + ct.byteLength);
        buf.set(salt, 0); buf.set(iv, 16); buf.set(new Uint8Array(ct), 28);
        return btoa(String.fromCharCode(...buf));
    }

    /**
     * 解密：密码错误时抛出 Error('密码错误')
     */
    async function decrypt(password, b64) {
        const buf = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
        const salt = buf.slice(0, 16);
        const iv = buf.slice(16, 28);
        const ct = buf.slice(28);
        const key = await deriveKey(password, salt);
        try {
            return DEC.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct));
        } catch {
            throw new Error('密码错误');
        }
    }

    return { encrypt, decrypt };
})();
