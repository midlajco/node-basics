import express from "express";
import path from "path";
import fs from "fs"
import morgan  from "morgan";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { validateTodo } from "./validation.js";
import todoRoutes from "./routes/todoRoutes.js";
import dotenv from "dotenv"


const app =express();
dotenv.config();

const storagepath =path.join(import.meta.dirname,"./storage.js")

const limiter = rateLimit({

    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS),
    limit: Number(process.env.RATE_LIMIT_MAX),
    message: "Too many requests. Try again later."
});




app.use(limiter);
app.use(morgan("combined"))
app.use(express.json());
app.use(cors({
     origin: process.env.CORS_ORIGIN
}))
app.use(helmet())


app.get("/", (req, res) => {
    res.send("Welcome to Todo API");
});
app.use("/todos",todoRoutes)



   




app.listen(process.env.PORT,()=>{
    console.log("server is running");
    
})

