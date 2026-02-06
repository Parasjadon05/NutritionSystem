import fs from 'fs';
import path from 'path';

const DATA_PATH = path.resolve('./server/users.json');

function ensureDataFile() {
  try {
    if (!fs.existsSync(DATA_PATH)) {
      fs.writeFileSync(DATA_PATH, JSON.stringify({}), 'utf8');
    }
  } catch (err) {
    console.error('Could not ensure users.json', err);
  }
}

ensureDataFile();

export function getUser(id) {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  const users = JSON.parse(raw || '{}');
  return users[id] || null;
}

export function upsertUser(id, data) {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  const users = JSON.parse(raw || '{}');
  users[id] = { ...(users[id] || {}), ...data };
  fs.writeFileSync(DATA_PATH, JSON.stringify(users, null, 2), 'utf8');
  return users[id];
}

export function findUserByGoogleId(googleId) {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  const users = JSON.parse(raw || '{}');
  return Object.values(users).find(u => u.googleId === googleId) || null;
}

