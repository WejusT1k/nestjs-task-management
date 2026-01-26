type ErrorWithCode = {
  code: string | number;
};

export function hasCode(error: unknown): error is ErrorWithCode {
  return typeof error === 'object' && error !== null && 'code' in error;
}
