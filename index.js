import express from "express";
import cors from "cors";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(fileUpload({ useTempFiles: true }));  // handle uploaded file

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

app.post("/upload", async (req, res) => {
  try {
    if (!req.files || !req.files.media) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const file = req.files.media;
    const uploadResponse = await cloudinary.uploader.upload(file.tempFilePath, {
      resource_type: "auto",
    });

    res.json({ url: uploadResponse.secure_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Backend running");
});
