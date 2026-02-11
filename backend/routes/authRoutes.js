import express from "express";
import {
  signup,
  login,
  getMe,
  forgetPassword,
  resetPassword,
  setProfile,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/forget-password", forgetPassword);
router.post("/reset-password/:token", resetPassword);
router.patch("/set-profile", protect, setProfile);

export default router;
