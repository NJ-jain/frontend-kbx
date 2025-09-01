// Placeholder for admin-only routes; currently allows all requests.
// To enable JWT, verify token here and check role === 'admin'.
export function adminOnly(_req, _res, next) {
    // TODO: implement JWT verification
    return next();
    }