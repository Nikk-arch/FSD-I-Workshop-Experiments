import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
const Student = mongoose.model("Student", new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 0 },
  branch: { type: String, required: true }
}, { timestamps: true }));

app.get("/", (req, res) => res.send("Student API is running"));
app.get("/students", async (req, res, next) => {
  try { res.json(await Student.find()); } catch (e) { next(e); }
});
app.post("/students", async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); } catch (e) { next(e); }
});
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.name === "ValidationError" || err.code === 11000 ? 400 : 500)
    .json({ error: err.message });
});

const port = process.env.PORT || 3000;
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
  app.listen(port, "0.0.0.0", () => console.log(`API running on port ${port}`));
} catch (e) {
  console.error("MongoDB connection failed:", e.message);
  process.exit(1);
}
