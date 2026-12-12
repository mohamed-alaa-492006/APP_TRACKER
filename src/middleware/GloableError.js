let mode = "dev";

export const globalErrorMiddleware = (err, req, res, next) => {
  if (mode === "dev") {
    return devmode(err, res);
  } else {
    return prodMode(err, res);
  }
};

const prodMode = (err, res) => {
  const code = err.statusCode || 500;
  return res.status(code).json({
    err: err.message,
  });
};

const devmode = (err, res) => {
  const code = err.statusCode || 500;
  return res.status(code).json({
    err: err.message,
    stack: err.stack,
  });
};
