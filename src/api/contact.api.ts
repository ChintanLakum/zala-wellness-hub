// src/api/contact.api.ts
import API from "./axios"; // your axios instance
import { AxiosResponse } from "axios";

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  subject: string;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "unseen" | "answered" | "old";
  createdAt: string;
  adminReply?: string;
}

/* ================= SEND CONTACT MESSAGE ================= */
export const sendContactMessage = async (
  data: ContactFormData
): Promise<AxiosResponse> => {
  try {
    const response = await API.post("/contact", data);
    return response;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else {
      throw new Error(error.message || "Failed to send contact message");
    }
  }
};

/* ================= GET ALL MESSAGES ================= */
export const getAllMessages = async (): Promise<ContactMessage[]> => {
  try {
    const response: AxiosResponse<ContactMessage[]> = await API.get("/contact");
    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else {
      throw new Error(error.message || "Failed to fetch messages");
    }
  }
};
