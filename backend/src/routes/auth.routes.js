import express from "express";
import { register_user, login_user, logout_user, get_current_user } from "../controller/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
// import { login_user } from "../controller/auth.controller.js";
// import wrapAsync from "../utile/tryCatchWrapper.js";

const router = express.Router();

router.post("/register", register_user);
router.post("/login", login_user);
router.post("/logout", logout_user);
router.get("/me", authMiddleware,get_current_user)
// , (req, res) => {
    // res.status(200).json({user:req.user})
// }

export default router;
