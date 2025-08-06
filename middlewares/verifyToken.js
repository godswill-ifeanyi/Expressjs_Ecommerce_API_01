import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {

    const token = req.headers.token.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: 'You are not authenticated' });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid access token' });
        }
        req.user = user;
        next();
    });
}

// Middleware to verify if the user is an admin
export const verifyAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.isAdmin) {
            next();
        } else {
            return res.status(403).json({ message: 'You are not allowed to perform this action' });
        }
    });
};

// Middleware to verify if the user is the owner of the resource
export const verifyUser = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.id === req.params.id || req.user.isAdmin) {
            next();
        } else {
            return res.status(403).json({ message: 'You are not allowed to perform this action' });
        }
    });
};