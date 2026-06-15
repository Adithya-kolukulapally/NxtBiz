export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  const payload = {
    message: status === 500 ? 'NxtBiz server error' : error.message
  };

  if (process.env.NODE_ENV !== 'production' && status === 500) {
    payload.detail = error.message;
  }

  res.status(status).json(payload);
}
