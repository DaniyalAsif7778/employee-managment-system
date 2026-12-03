class ApiError extends Error {
  constructor(
    statusCode,
    message = 'something went wrong',
    errors = [],
    stack = ''
  ) {
    super(message);
    Object.defineProperty(this, 'message', {
      value: message,
      enumerable: true,
      writable: true,
      configurable: true,
    });
    this.statusCode = statusCode;
    this.errors = errors;
    this.data = null;
    this.success = null;

    if (this.stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
