import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({

  userId: {
    type: String
  },

  fullName: {
    type: String
  },

  professionalTitle: {
    type: String
  },

  email: {
    type: String
  },

  phone: {
    type: String
  },

  address: {
    type: String
  },

  profilePhoto: {
    type: String
  },

  linkedin: {
    type: String
  },

  github: {
    type: String
  },

  portfolio: {
    type: String
  },

  summary: {
    type: String
  },

  skills: {
    type: String
  },

  education: {
    type: String
  },

  experience: {
    type: String
  },

  projects: {
    type: String
  },

  certifications: {
    type: String
  },

  languages: {
    type: String
  },

  interests: {
    type: String
  }

}, {
  timestamps: true
});

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;