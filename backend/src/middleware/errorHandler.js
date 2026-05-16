export const errorHandler = (err, req, res, next) => {
  const timestamp = new Date().toISOString();
  const status = err.status || 500;
  const message = err.message || 'Internal server error';

  console.error(`[${timestamp}] Error on ${req.method} ${req.path}: ${message}`);

  const response = {
    error: {
      message,
      status,
      timestamp
    }
  };

  if (process.env.NODE_ENV !== 'production' && err.stack) {
    response.error.stack = err.stack;
  }

  res.status(status).json(response);
};
