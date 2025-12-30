import express from "express";
import dotenv from "dotenv";
import alertRoutes from "./routes/alertRoute.js";

const app = express();
dotenv.config();
let port = process.env.PORT;
app.use("/api",alertRoutes)
app.listen(port, (err) => {
    if (!err) {
        console.log(`server is running on port: ${port}`);
    } else {
        console.log("server connection failed!", err);
    }
});
