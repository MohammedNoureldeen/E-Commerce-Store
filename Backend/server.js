import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.listen(process.env.PORT || 5000, (req, res) => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
