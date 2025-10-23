export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string | Record<string, any>;
  statusCode?: number;
}
