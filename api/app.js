import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAppServer } from '../server.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let cachedHandler = null;

function getHandler() {
  if (!cachedHandler) {
    const mongoUri = process.env.MONGODB_URI || '';
    const dbName = process.env.MONGODB_DB || 'content_calendar';
    const fallbackBaseDir = process.env.VERCEL
      ? path.join(os.tmpdir(), 'content-calendar')
      : rootDir;

    const { handler } = createAppServer({
      baseDir: fallbackBaseDir,
      publicDir: path.join(rootDir, 'public'),
      mongoUri,
      dbName,
    });
    cachedHandler = handler;
  }
  return cachedHandler;
}

export default async function vercelHandler(req, res) {
  const handler = getHandler();
  return handler(req, res);
}
