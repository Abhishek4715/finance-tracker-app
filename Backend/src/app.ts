import express from "express";
import { fakeAuth } from "./middlewares/fakeAuth";
import { transactionRouter } from "./routes/transaction.routes";
import { categoryRouter } from "./routes/category.routes";
import authRouter from "./routes/auth.routes";

const app = express();

app.use(express.json());
app.use("/api/transactions", fakeAuth, transactionRouter);
app.use("/api/categories", fakeAuth, categoryRouter)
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