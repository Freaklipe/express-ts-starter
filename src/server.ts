import app from './app.js';
import { env } from './config/env.js';

const PORT = env.server.port;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}/api`);
});