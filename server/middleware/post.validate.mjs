// Requirement คือ Admin สามารถสร้างแบบทดสอบเข้ามาในระบบได้ โดยที่

// ข้อมูลของแบบทดสอบจะต้องมี Title, Content, Category และ Email ของผู้สร้างแบบทดสอบ
// Email ของผู้สร้างแบบทดสอบจะต้องมีรูปแบบ Email ที่ถูกต้อง
// ข้อมูล Category จะต้องมีค่าเป็น String "Math", "English" และ "Biology" เท่านั้น
// Content จะต้องมีความยาวอยู่ในระหว่าง 500 - 1000 ตัวอักษร

// ในกรณีที่ Client แบบข้อมูลมาแล้วไม่ผ่าน Validation Rule ❌ ตัว Server
// จะต้องส่ง Response พร้อม Status ที่ถูกต้องกลับไปบอก Client ว่าข้อมูลส่วนไหนไม่ถูกต้อง

export const validatePost = (req, res, next) => {
  const { title, content, category, email } = req.body;

  if (!title) {
    return res.status(400).json({ message: "กรุณากรอก Title" });
  }

  if (!content) {
    return res.status(400).json({ message: "กรุณากรอก Content" });
  }

  if (!category) {
    return res.status(400).json({ message: "กรุณากรอก Category" });
  }
  if (!email) {
    return res.status(400).json({ message: "กรุณากรอก Email" });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "รูปแบบอีเมลไม่ถูกต้อง" });
  }

  const subjectCategories = ["Math", "English", "Biology"];
  if (category && !subjectCategories.includes(category)) {
    return res
      .status(400)
      .json({
        message: "หมวดหมู่ต้องเป็น Math, English หรือ Biology เท่านั้น",
      });
  }

  if (content && (content.length < 500 || content.length > 1000)) {
    return res
      .status(400)
      .json({ message: "เนื้อหาต้องมีความยาวระหว่าง 500 - 1000 ตัวอักษร" });
  }

  next();
};
