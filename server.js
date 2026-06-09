const express = require("express");
const connectDB = require("./config/db");

const bookRoutes = require("./routes/bookR");
const userRoutes = require("./routes/userR");
const transactionRoutes = require("./routes/transactionR");

const app = express();
const path = require("path");

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

connectDB();

app.use(express.json());

app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);

app.listen(5000, () => {
    console.log("Server Running On Port 5000");
});