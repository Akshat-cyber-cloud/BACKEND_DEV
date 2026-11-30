import express from "express";
import { authenticateToken } from "../middleware/auth.middlware.js";
import { handleRegister, handleLogin, handleGetMe, handleLogout } from "../controllers/auth.controller.js";

const router = express.Router();

router.post('/register', handleRegister);
router.post('/login', handleLogin);
router.get('/me', authenticateToken, handleGetMe);
router.post('/logout', handleLogout);

export default router;
