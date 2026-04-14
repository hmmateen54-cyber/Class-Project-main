const express = require("express");
const mongoose = require("mongoose");
const router = require("./Routes/routes");
const dotenv = require("dotenv");

dotenv.config();

const Port = process.env.PORT;

const app = express();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

app.use(express.json());
app.use("/auth", router);

app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
