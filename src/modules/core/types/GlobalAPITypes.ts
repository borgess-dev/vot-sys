export type ApiError = {
  httpStatus: number;
  exceptionDateTime: Date;
  errors: string[];
}
