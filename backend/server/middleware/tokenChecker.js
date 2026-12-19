const jwt = require("jsonwebtoken");
const KEY = process.env.JWT_KEY || "project1"

// checks the token sent in header "authorization"
const tokenCheckerMid = async (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({
            message: "unauthorized",
            status: 401,
            success: false,
        });
    }
    jwt.verify(token, KEY, (error, decoded) => {
        if (error) {
            return res.status(401).json({
                status: 401,
                success: false,
                message: error.message
            })
        }
        req.decoded = decoded;
        next();
    });
}
module.exports = tokenCheckerMid;
