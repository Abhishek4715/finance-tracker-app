import express from "express";
import { auth } from "./middlewares/auth";
import { transactionRouter } from "./routes/transaction.routes";
import { categoryRouter } from "./routes/category.routes";
import authRouter from "./routes/auth.routes";
import adminRouter from "./routes/admin.routes";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/transactions", auth, transactionRouter);
app.use("/api/categories", auth, categoryRouter)
app.use("/api/auth", authRouter)
app.use("/api/admin", adminRouter);

app.get('/', (req, res) => {
    res.send("<h1>This is Finance Tracker Home Page</h1>");
})

// Must come after all routes
app.use(errorHandler);

const port = process.env.PORT || 3000;
const start = async () => {
    try {
        app.listen(port, () => console.log(`Server Started on port ${port}`));
    } catch (error) {
        console.log(error);
    }
}

start();

export default app;