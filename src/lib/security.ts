// Security utility functions for password hashing and data protection

/**
 * Hash a password using SHA-256
 * Note: For production, use a proper password hashing library like bcrypt with a backend server
 * This is a client-side implementation for demonstration purposes
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Verify a password against a hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
}

/**
 * Encrypt sensitive data (simplified - for production use proper encryption)
 */
export function encryptData(data: string): string {
  // In production, use proper encryption like AES
  // This is a placeholder that base64 encodes for basic obfuscation
  return btoa(unescape(encodeURIComponent(data)));
}

/**
 * Decrypt sensitive data
 */
export function decryptData(encryptedData: string): string {
  try {
    return decodeURIComponent(escape(atob(encryptedData)));
  } catch (error) {
    console.error('Decryption error:', error);
    return '';
  }
}

