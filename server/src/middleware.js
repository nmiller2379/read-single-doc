// This function handles async errors in Express routes. It wraps an async function and passes any errors to the next middleware.
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// This middleware handles 404 Not Found errors. It sends a JSON response with a 404 status code and a message. It is invoked when no other route matches the request.
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({ message: "Resource not found" });
};

// This middleware handles general errors. It logs the error stack to the console and sends a JSON response with a 500 status code and a message.
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const status = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status).json({ success: false, message: err.message });
};
