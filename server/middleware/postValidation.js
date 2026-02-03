function postValidation(req, res, next) {
    const { title, content, category, email } = req.body ?? {};

    if (!title || !content || !category || !email) {
        return res.status(400).json({ error: "Missing required fields" });
    }

     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
     if (!emailPattern.test(email)) {
        return res.status(400).json({ error: "The email format is incorrect." });
     }

    const dataCategory = ["Math", "English", "Biology"];
    if (!dataCategory.includes(category)) {
        return res.status(400).json({ error: "No such category in the database" });
    }

    const contentLength = content.length;
    if (contentLength > 1000 || contentLength < 500) {
        return res.status(400).json({ error: `length of content should have between 500-1000 character, but got ${contentLength}` });
    }


    next();
}

export default postValidation
