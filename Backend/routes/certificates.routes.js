import express from "express";
import multer from "multer";
import verifyAdmin from "../Middlewares/verifyAdmin.js";
import {
  getCertificates,
  addCertificate,
  deleteCertificate,
  getCertificateById,
  updateCertificate,
} from "../Controllers/certificatesController.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });


/* PUBLIC ROUTES */
router.get("/", getCertificates);
router.get("/:id", getCertificateById);
router.post("/", verifyAdmin, upload.single("image"), addCertificate);
router.patch("/:id", verifyAdmin, upload.single("image"), updateCertificate);
router.delete("/:id", verifyAdmin, deleteCertificate);



export default router;
