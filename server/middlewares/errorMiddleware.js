export const errorHandler = (error, req, res, next) => {
  console.log('statuscode', error.statusCode);
  console.log('message', error.message);
  
  const statuscode = error.statusCode || 500;

  res
    .status(statuscode)
    .json({ success: false, message: error.message || "Internal server error" });
};
