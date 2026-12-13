export const errorHandler = (err, req, res, next) => {
  console.log('statuscode', err.statusCode);
  
  const statuscode = err.statusCode || 500;

  res
    .status(statuscode)
    .json({ success: false, message: err.message || "Internal server error" });
};
