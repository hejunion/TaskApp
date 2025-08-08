
const errorHandler = (err, req, res, next) => {
   // console.error(err.stack);
   const statusCode = res.statusCode ? res.statusCode : 500; // Set default to 500 if not set
    res.status(statusCode).json({
        message: err.message,
        error: err.message,
    });
}

module.exports = { errorHandler};