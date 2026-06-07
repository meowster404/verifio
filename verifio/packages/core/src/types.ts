export interface ValidationResult {
  valid: boolean;
  errors: string[];
  meta?: Record<string, unknown>;
}
