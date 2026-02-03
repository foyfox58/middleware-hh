import express from "express";

const app = express();
const port = 4001;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.post("/assignments", (req, res) => {
  const { title, content, category, email } = req.body;

  // 1️⃣ ตรวจว่ามีข้อมูลครบไหม
  if (!title || !content || !category || !email) {
    return res.status(400).json({
      message: "Title, Content, Category and Email are required",
    });
  }

  // 2️⃣ ตรวจรูปแบบ Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format",
    });
  }

  // 3️⃣ ตรวจ Category
  const allowedCategories = ["Math", "English", "Biology"];
  if (!allowedCategories.includes(category)) {
    return res.status(400).json({
      message: "Category must be Math, English or Biology",
    });
  }

  // 4️⃣ ตรวจความยาว Content
  if (content.length < 500 || content.length > 1000) {
    return res.status(400).json({
      message: "Content length must be between 500 and 1000 characters",
    });
  }
  // สมมุติว่าตรงนี้มีโค้ดที่เขียน Query เชื่อมต่อกับฐานข้อมูล
  // เพื่อสร้าง Assignment เขียนเอาไว้แล้ว
  return res.status(201).json({ message: "Create assignment successfully" });
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
