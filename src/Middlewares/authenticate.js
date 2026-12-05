const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
    const authorization = req.headers.authorization;
    const parts = authorization ? authorization.trim().split(/\s+/) : [];
    const [scheme, token] = parts;

    if (parts.length !== 2 || scheme !== 'Bearer' || !token) {
        return res.status(401).json({ error: 'A bearer token is required' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (typeof payload !== 'object' || !payload.userId) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }

        req.auth = payload;
        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }
        next(error);
    }
};

module.exports = authenticate;
