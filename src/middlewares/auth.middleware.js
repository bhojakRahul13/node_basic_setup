const jwt = require("jsonwebtoken");

const auth = (requiredRoles = []) => {
    return async (req, res, next) => {
        try {
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({
                    message: "No token provided",
                });
            }

            const token = authHeader.split(" ")[1];

            // Verify token
            const payload = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            // Role check
            if (
                requiredRoles.length &&
                !requiredRoles.includes(payload.role)
            ) {
                return res.status(403).json({ message: "Access denied" });
            }

            req.user = payload;

            next();
        } catch (err) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
    };
};

module.exports = auth;