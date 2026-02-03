import express from "express";
import postValidation from "./middleware/postValidation.js";

const app = express();
const port = process.env.PORT || 4001;

app.use(express.json());

app.use((err, req, res, next) => {
  if (err?.type === "entity.parse.failed" || err instanceof SyntaxError) {
    return res.status(400).json({
      error: "Invalid JSON in request body. Please send valid JSON.",
    });
  }

  return next(err);
});

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.post("/assignments", postValidation, (req, res) => {
  // สมมุติว่าตรงนี้มีโค้ดที่เขียน Query เชื่อมต่อกับฐานข้อมูล
  // เพื่อสร้าง Assignment เขียนเอาไว้แล้ว
  return res.status(201).json({ message: "Create assignment successfully" });
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
