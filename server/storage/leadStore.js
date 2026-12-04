import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

let writeQueue = Promise.resolve();

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(LEADS_FILE);
  } catch {
    await fs.writeFile(LEADS_FILE, '[]\n', 'utf8');
  }
}

export async function saveLead(leadInput) {
  const referenceId = `DD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const record = {
    referenceId,
    ...leadInput,
    submittedAt: new Date().toISOString(),
  };

  writeQueue = writeQueue.then(async () => {
    await ensureStore();
    const raw = await fs.readFile(LEADS_FILE, 'utf8');
    let existing = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(LEADS_FILE, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');
  });

  await writeQueue;
  return record;
}

export async function getAllLeads() {
  await ensureStore();
  const raw = await fs.readFile(LEADS_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getLeadCount() {
  const leads = await getAllLeads();
  return leads.length;
}
