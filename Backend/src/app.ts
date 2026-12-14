import express from "express";
import { auth } from "./middlewares/auth";
import { transactionRouter } from "./routes/transaction.routes";
import { categoryRouter } from "./routes/category.routes";
import authRouter from "./routes/auth.routes";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/transactions", auth, transactionRouter);
app.use("/api/categories", auth, categoryRouter)
app.use("/api/auth", authRouter)

app.get('/', (req, res) => {
    res.send("<h1>This is Finance Tracker Home Page</h1>");
})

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