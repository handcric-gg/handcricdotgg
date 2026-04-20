/**
 * Generates a standardized API success response.
 */
export const successResponse = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({ success: true, ...data });
};

/**
 * Generates a standardized API error response.
 */
export const errorResponse = (res, message, statusCode = 400) => {
  return res.status(statusCode).json({ success: false, error: message });
};

/**
 * Creates an error object with a custom HTTP status code attached.
 */
export const createError = (message, statusCode = 500) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};
