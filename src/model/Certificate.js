// models/Certificate.js
import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema({
  registrationNo: {
    type: String,
    required: true,
    trim: true,
  },

  studentName: {
    type: String,
    required: true,
    trim: true,
  },

  fatherName: {
    type: String,
    required: true,
    trim: true,
  },

  // age → birthDate (changed to Date)
  birthDate: {
    type: Date,
    required: true,
  },

  sex: {
    type: String,
    required: true,
    enum: ["Male", "Female", "Other"],
  },

  courseName: {
    type: String,
    required: true,
    trim: true,
  },

  courseStartDate: {
    type: Date,
    required: true,
  },

  courseEndDate: {
    type: Date,
    required: true,
  },

  certificateId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },

  qrUrl: {
    type: String,
    required: true,
  },

  qrCodeImage: {
    type: String,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent model recompilation in Next.js hot reload
export default mongoose.models.Certificate ||
  mongoose.model("Certificate", CertificateSchema);
