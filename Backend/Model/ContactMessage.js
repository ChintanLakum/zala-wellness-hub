import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    subject: {type: String,  trim: true },
    message: { type: String, required: true, trim: true },

    // Status: unseen / viewed / replied
    status: {
      type: String,
      enum: ["unseen", "viewed", "replied"],
      default: "unseen",
    },

    // Admin reply
    reply: { type: String, trim: true },

    // Optional metadata
    ip: { type: String },
    userAgent: { type: String },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt
  }
);

const ContactMessage = mongoose.model("ContactMessage", contactSchema);

export default ContactMessage;
