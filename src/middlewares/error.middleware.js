const responseHandler = (req, res, next) => {
    res.success = (data, message = "Success", status = 200) => {
        return res.status(status).json({ success: true, message, data });
    };

    res.error = (message = "Error", status = 400) => {
        return res.status(status).json({ success: false, message });
    };

    next();
};


const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
        stack: process.env.NODE_ENV === "development" ? err.stack : {}
    });
};

module.exports = { responseHandler, globalErrorHandler };