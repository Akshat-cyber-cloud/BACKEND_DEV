import express, {Request , Response} from "express";
import authRoutes from './routes/auth.route.js';

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy and running"
    })
})

export default app;