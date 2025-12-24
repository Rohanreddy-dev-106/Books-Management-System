import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export default function jwtAuth(req, res, next) {
    const token = req.cookies.jwtToken;
    

    if (!token) {
        res.status(401).send("Invallid cred...");
    } else {
        try {
            const paylode = jwt.verify(token, process.env.JWT_TOKEN_KEY);
            console.log(paylode);
            req.UserID = paylode.UserID;
            req.userName=paylode.name;
        } catch (error) {
            res.status(401).send("Invallid cred...");
        }
        next();
    }
}
