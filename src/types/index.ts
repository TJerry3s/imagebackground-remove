export interface ProcessedImage {
  url: string;
  blob: Blob;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}
