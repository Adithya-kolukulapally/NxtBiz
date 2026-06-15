export function validate(schema) {
  return (req, _res, next) => {
    const parsed = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!parsed.success) {
      const error = new Error('Validation failed');
      error.status = 400;
      error.errors = parsed.error.flatten();
      next(error);
      return;
    }

    req.validated = parsed.data;
    next();
  };
}
