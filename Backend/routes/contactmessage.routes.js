import express from "express";
import {sendMessage, getAllMessages} from "../Controllers/contactMessageController.js";

const router = express.Router();
// Send a message
router.post("/", sendMessage);

// Get all messages
router.get("/", getAllMessages);

export default router;
