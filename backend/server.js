const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./src/config/db");
const studentRoutes = require("./src/routes/studentRoutes");
const errorHandler = require("./src/middleware/errorHandler");
const loggerMiddleware = require("./src/middleware/loggerMiddleware");
const timestampMiddleware = require("./src/middleware/timeStampMiddleware");
const notFoundMiddleware = require("./src/middleware/notFoundMiddleware");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(timestampMiddleware)
app.use(loggerMiddleware);


app.use("/api/students",studentRoutes);

app.use(notFoundMiddleware)
app.use(errorHandler);

app.get("/",(res, req)=> {
    res.status(200)({
        success: true,
        message: "student management API runnning successfully "
    });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
})