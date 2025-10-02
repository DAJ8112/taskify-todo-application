// const jwt = require("jsonwebtoken");
import jwt from "jsonwebtoken";
export const JWT_SECRET = "machuda";

export function authenticate(req, res, next) {
    const token = req.headers.token;
    const user = jwt.verify(token, JWT_SECRET);

    if (user) {
        req.email = user.email;
        next();
    } else {
        res.status(403).json({
            message: "Invalid Credentials"
        })
    }
}