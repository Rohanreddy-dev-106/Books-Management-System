import express from "express";
import userRouts from "./router/user.router.js";
import productRoutes from "./router/product.router.js";
import jwtAuth from "./middlewares/jwt.auth.js";
import cookieParser from "cookie-parser";
import swagger from "swagger-ui-express";
import CORS from "cors";
import { readFileSync } from 'fs';
const server = express();
const data = JSON.parse(readFileSync("./swagger.json", 'utf8'));
server.use("/api-doc-BookReviewManagement",swagger.serve,swagger.setup(data))
server.use(express.json());
server.use(cookieParser());
const corsoptions = {
    origin: "*",
    allowedHeadders: "*",
};
server.use(CORS(corsoptions));

// server.use(jwtAuth);

server.use("/api/users", userRouts);
server.use("/api/products", productRoutes);
export default server;
