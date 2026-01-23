// controllers/resumeController.js

import Resume from "../models/Resume.js";
import imagekit from "../config/imageKit.js";
import fs from "fs";

/* ===============================
   Create a New Resume
   POST : /api/resume/create
================================ */
export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newResume = await Resume.create({
      userId,
      title,
    });

    return res.status(201).json({
      message: "Resume created successfully",
      resume: newResume,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ===============================
   Delete Resume
   DELETE : /api/resumes/delete/:resumeId
================================ */
export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const deletedResume = await Resume.findOneAndDelete({
      userId,
      _id: resumeId,
    });

    if (!deletedResume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ message: "Resume deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ===============================
   Get Resume by ID (Private)
   GET : /api/resumes/get/:resumeId
================================ */
export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      userId,
      _id: resumeId,
    }).select("-__v -createdAt -updatedAt");

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ===============================
   Get Resume by ID (Public)
   GET : /api/resumes/public/:resumeId
================================ */
export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      _id: resumeId,
      public: true,
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ===============================
   Update Resume
   PUT : /api/resume/update
================================ */
export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData } = req.body;
    const image = req.file; // from multer

    if (!resumeId || !resumeData) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Parse resume data safely
    let resumeDataCopy;
    try {
      resumeDataCopy =
        typeof resumeData === "string"
          ? JSON.parse(resumeData)
          : resumeData;
    } catch {
      return res
        .status(400)
        .json({ message: "Invalid resume data format" });
    }

    // Upload image if exists
    if (image) {
      const uploadResponse = await imagekit.upload({
        file: fs.createReadStream(image.path),
        fileName: image.originalname,
        folder: "user-resumes",
      });

      if (!resumeDataCopy.personal_info) {
        resumeDataCopy.personal_info = {};
      }

      resumeDataCopy.personal_info.profileImage = uploadResponse.url;

      // remove temp file
      fs.unlinkSync(image.path);
    }

    const updatedResume = await Resume.findOneAndUpdate(
      { userId, _id: resumeId },
      resumeDataCopy,
      { new: true }
    );

    if (!updatedResume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({
      message: "Resume updated successfully",
      resume: updatedResume,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
