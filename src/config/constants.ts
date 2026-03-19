export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes
export const ALLOWED_FORMATS = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const API_TIMEOUT = 30000; // 30 seconds
export const MAX_RETRIES = 2;

export const UPLOAD_CONFIG = {
  maxFiles: 1,
  maxSize: MAX_FILE_SIZE,
  accept: {
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/webp': ['.webp'],
  },
} as const;
