import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import adminRoutes from "./routes/admin.routes.js";
import certificateRoutes from "./routes/certificates.routes.js";
import contactRoutes from "./routes/contactmessage.routes.js";

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/admin", adminRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/contact", contactRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
