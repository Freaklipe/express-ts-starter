import express from 'express';
import router from './routes/index.js';
import { notFoundMiddleware } from './middlewares/not-found.middleware.js';

const app = express();

// Middlewares globales
app.use(express.json());

// Rutas
app.use('/api', router);

app.use(notFoundMiddleware);

export default app;