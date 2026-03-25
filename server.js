const express = require("express");
const mongoose = require("mongoose");
const articleRoutes = require("./routes/articles");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini CMS API is running 🚀");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("Error:", err));

// Routes
app.use("/articles", articleRoutes);

// Server
app.listen(3001, () => {
  console.log("Server running on port 3001");
});