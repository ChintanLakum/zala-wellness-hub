import ContactMessage from "../Model/ContactMessage.js";

export const sendMessage = async (req, res) => {
  try {
    const { name, email, phone, message, subject } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const newMessage = new ContactMessage({
      name,
      email,
      phone,
      subject,
      message,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });

    await newMessage.save();

    res.status(201).json({ message: "Message sent successfully." });
  } catch (err) {
    console.error("Error in sendMessage:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
