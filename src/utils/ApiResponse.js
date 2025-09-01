export class ApiResponse {
    constructor({ success = true, message = 'OK', data = null, meta = null }) {
    this.success = success;
    this.message = message;
    this.data = data;
    if (meta) this.meta = meta;
    }
    }
    
    
    export class ApiError extends Error {
    constructor(statusCode = 500, message = 'Internal Server Error') {
    super(message);
    this.statusCode = statusCode;
    }
    }