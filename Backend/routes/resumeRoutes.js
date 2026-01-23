import express from "express";
import protect from "../middlewares/authMiddleware.js";
import { createResume, deleteResume, getResumeById, updateResume } from "../controllers/ResumeController.js";
import { upload } from "@testing-library/user-event/dist/cjs/utility/upload.js";

const resumeRouter = express.Router();


resumeRouter.post('/create',protect,createResume);
resumeRouter.delete('/delete/:resumeID',protect,deleteResume);
resumeRouter.put('/update',upload.single('image'),protect,updateResume)
resumeRouter.get('/get/:resumeID',protect,getResumeById);
resumeRouter.get('/public/:resumeID',getPublicResumeById);

export default resumeRouter;