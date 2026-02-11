import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectDB.js";
import router from "./routes/authRoutes.js";
import songrouter from "./routes/songRoutes.js";
import jwt from "jsonwebtoken";

dotenv.config(".env");
const PORT = process.env.PORT || 5001;

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/songs", songrouter);
app.use("/api/auth", router);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
