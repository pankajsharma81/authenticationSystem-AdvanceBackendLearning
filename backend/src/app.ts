import express from "express";
import helmet from "helmet";
import cors from "cors"
import cookieParser from "cookie-parser";
import { env } from "./config/env.config.js";
import { AppError } from "./utils/common/errors/app-error.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import { pinoHttp } from "pino-http";
import { logger } from "./config/logger.js";

const app = express();

app.use(pinoHttp({logger}))

app.use(helmet());
app.use(
    cors({ origin: env.FRONTEND_URL ?? "http://localhost:5173", credentials: true})
);

app.use(express.json({limit: "10kb"}));
app.use(express.urlencoded({ extended: true, limit: "10kb"}));
app.use(cookieParser());


app.get("/health-check", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "server is healthy"
    })
})

app.use((req,_res,next) => {
    next(new AppError(`cannot find ${req.originalUrl} on this server`, 404))
});

app.use(globalErrorHandler)

export default app;