import express from 'express';
import cors from 'cors';
import apiRouter from './routes/api.js'; // router serving /traits and /connect

// ...existing code...
const app = express();

// Enable CORS for frontend development (replace with stricter config in production)
app.use(cors());
app.use(express.json());

// Basic health route
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Holdify API' });
});

// Mount API routes under /api
app.use('/api', apiRouter);

// Export default so `import app from './app.js'` works
export default app;
// ...existing code...