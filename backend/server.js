import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./database/connectDB.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.warn("⚠️  JWT_SECRET not set in .env — using an insecure dev fallback. Do NOT use this in production.");
}

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

connectDB();

app.use("/api/auth", authRoutes);

app.get("/api/status", (req, res) => {
  res.json({ status: "ok" });
});

app.get('/', (req,res)=>{
  res.send('<h1>welcome to backend</h1>')
})


app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
