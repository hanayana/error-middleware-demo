// Subtask 3.1: Global Error Handler
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Subtask 4.2: Structured JSON Response
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    res.status(statusCode).json({
        success: false,
        message: err.message || "Something went wrong"
    });
};

module.exports = errorHandler;