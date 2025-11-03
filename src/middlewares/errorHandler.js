 export default function errorHandler(err, req, res, next) {
    const code = res.code ? res.code : 500;
    res.status(code)

    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    })
 }