import server from "./index.js";
import mongodbconnection from "./config/mongoss.config.js"
import dotenv from "dotenv";
dotenv.config();

const PORT=process.env.PORT;

server.listen(PORT ,()=>mongodbconnection());
console.log(`server started at ${PORT}`);
