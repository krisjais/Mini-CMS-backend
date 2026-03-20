const express = require("express");
const mongoose = require("mongoose");
const articleRoutes = require("./routes/articles");

const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini CMS API is running 🚀");
});

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://kris:dKfmEuTecTCiVFl6@cluster0.3hiyoih.mongodb.net/minicms?retryWrites=true&w=majority")
.then(() => {
  console.log("MongoDB Atlas Connected");
})
.catch((err) => {
  console.log("Error:", err);
});

// Routes
app.use("/articles", articleRoutes);


// Server Start
app.listen(3001, () => {
  console.log("Server running on port 3001");
});