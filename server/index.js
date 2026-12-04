import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import contactRouter from './routes/contact.js';
import { getAllLeads } from './storage/leadStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'dashy-digital-api',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/contact', contactRouter);

app.get('/api/leads', async (req, res) => {
  const configuredKey = process.env.ADMIN_KEY?.trim();
  if (!configuredKey) {
    return res.status(404).json({ error: 'Not enabled' });
  }
  const providedKey = req.get('x-admin-key') || req.query.key;
  if (providedKey !== configuredKey) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const leads = await getAllLeads();
  return res.json({ count: leads.length, leads });
});

const distDir = path.resolve(__dirname, '../dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Dashy Digital API server listening on http://0.0.0.0:${PORT}`);
});
