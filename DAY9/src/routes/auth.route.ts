import express from "express";
import { authenticateToken } from "../middleware/auth.middlware.js";
import { handleRegister , handleLogin , handleGetMe} from "../controllers/auth.controller.js";

const router = express.Router();

router.post('/register', handleRegister);

router.post('/login', handleLogin);

router.get('/me', authenticateToken, handleGetMe);



export default router;