import express from 'express';
import router from './routes/index.js';

const app = express();

// Middlewares globales
app.use(express.json());

// Rutas
app.use('/api', router);

export default app;