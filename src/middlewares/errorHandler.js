import { ApiResponse, ApiError } from '../utils/ApiResponse.js';


export function notFound(_req, _res, next) {
next(new ApiError(404, 'Route not found'));
}


// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
const status = err.statusCode || 500;
const message = err.message || 'Something went wrong';
if (process.env.NODE_ENV !== 'test') {
console.error('❌', status, message);
}
res.status(status).json(new ApiResponse({ success: false, message }));
}