const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");

require("./config/db");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use(cors());
app.use(helmet());
app.use(cookieParser());
app.use("/api/auth", require("./routes/authRoutes"));
app.get("/", (req, res) => {
    res.send("Secure Login System Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});