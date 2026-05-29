import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rootRouter from './src/routers/root.router.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', rootRouter);

// Error Handling Middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status: 'error',
        message: err.message || 'Internal Server Error'
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
