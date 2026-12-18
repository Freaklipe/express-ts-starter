const host = process.env.SVR_HOST?.trim() || '0.0.0.0';
const port = Number(process.env.SVR_PORT ?? 3000);
const nodeEnv = process.env.NODE_ENV ?? 'development';

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('La variable PORT debe ser un puerto válido.');
}

if (!['development', 'production', 'test'].includes(nodeEnv)) {
    throw new Error('La variable NODE_ENV no es válida. => evelopment, production, test');
}

export const env = {
    server: {
        host,
        port,
    },
    nodeEnv,
};