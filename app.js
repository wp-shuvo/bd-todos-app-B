require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const itemRoutes = require("./routes/itemRoutes");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8081;

// ✅ Allow requests from your frontend (Vite on port 5173)
app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to the database
connectDB();

// Routes
app.use("/item", itemRoutes);

app.get("/", (req, res) => {
  res.status(200).send(`Server is running at port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
