import Certificate from "../Model/Certificates.js";
import cloudinary from "../config/cloudinary.js";
import uploadToCloudinary from "../utils/uploadsToCloudinary.js";


// GET ALL CERTIFICATES
export const getCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find().sort({
      priority: 1,
      createdAt: -1,
    });

    res.json({
      success: true,
      data: certificates,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


// GET CERTIFICATE BY ID
export const getCertificateById = async (req, res) => {
  try {
    const cert = await Certificate.findById(req.params.id);

    if (!cert) {
      return res.status(404).json({
        success: false,
        message: "Certificate not found",
      });
    }

    res.json({
      success: true,
      message: "Certificate fetched successfully",
      data: cert,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


// ADD CERTIFICATE
export const addCertificate = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !priority || !req.file) {
      return res.status(400).json({
        success: false,
        message: "Title, Priority and Image required",
      });
    }

    // upload image
    const result = await uploadToCloudinary(req.file.buffer);

    const cert = await Certificate.create({
      title,
      description,
      priority,
      image: result.secure_url,
      public_id: result.public_id,
    });

    res.json({
      success: true,
      message: "Certificate uploaded successfully",
      data: cert,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


// UPDATE CERTIFICATE
// UPDATE CERTIFICATE
export const updateCertificate = async (req, res) => {
  try {
    const cert = await Certificate.findById(req.params.id);

    if (!cert) {
      return res.status(404).json({
        success: false,
        message: "Certificate not found",
      });
    }

    let imageUrl = cert.image;
    let publicId = cert.public_id;

    // if new image uploaded → replace old image
    if (req.file) {
      // delete old image from cloudinary
      await cloudinary.uploader.destroy(cert.public_id);

      // upload new image
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
      publicId = result.public_id;
    }

    cert.title = req.body.title || cert.title;
    cert.description = req.body.description || cert.description;
    cert.priority = req.body.priority || cert.priority;
    cert.image = imageUrl;
    cert.public_id = publicId;

    await cert.save();

    res.json({
      success: true,
      message: "Certificate updated successfully",
      data: cert,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// DELETE CERTIFICATE
export const deleteCertificate = async (req, res) => {
  try {
    const cert = await Certificate.findById(req.params.id);

    if (!cert) {
      return res.status(404).json({
        success: false,
        message: "Certificate not found",
      });
    }

    // delete from cloudinary
    await cloudinary.uploader.destroy(cert.public_id);

    // delete from db
    await Certificate.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Certificate deleted successfully",
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
