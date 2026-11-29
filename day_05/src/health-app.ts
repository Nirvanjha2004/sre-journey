import express, { Request, Response } from 'express';

const app = express();

app.use(express.json());

const PORT: number = 3000;

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: "healthy",
        uptime: process.uptime()
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
