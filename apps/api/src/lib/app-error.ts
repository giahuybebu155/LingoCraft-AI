import { ERROR_HTTP_STATUS, type ApiErrorBody, type ErrorCode } from '@trekmate/shared';

type Extra = Omit<ApiErrorBody['error'], 'code' | 'message'>;

/** Lỗi nghiệp vụ có mã trong api-spec.md §5. Handler `throw new AppError(...)`, errorHandler lo phần còn lại. */
export class AppError extends Error {
  readonly status: number;

  constructor(
    readonly code: ErrorCode,
    message: string,
    readonly extra: Extra = {},
  ) {
    super(message);
    this.name = 'AppError';
    this.status = ERROR_HTTP_STATUS[code];
  }

  toBody(): ApiErrorBody {
    return { error: { code: this.code, message: this.message, ...this.extra } };
  }
}
