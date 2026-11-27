
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const envPath = path.join(__dirname, '..', '.env.local');
const collectionPath = path.join(
  __dirname,
  '..',
  'backend',
  'tests',
  'postman_tests.json'
);

if (!fs.existsSync(envPath)) {
  console.error('Error: .env.local file was not found.');
  process.exit(1);
}

if (!fs.existsSync(collectionPath)) {
  console.error('Error: Postman collection was not found.');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');

function getEnvValue(name) {
  const line = envContent
    .split(/\r?\n/)
    .find(line => line.trim().startsWith(`${name}=`));

  if (!line) return '';

  return line
    .slice(line.indexOf('=') + 1)
    .trim()
    .replace(/^["']|["']$/g, '');
}

const supabaseUrl = getEnvValue('VITE_SUPABASE_URL');
const supabaseKey = getEnvValue('VITE_SUPABASE_PUBLISHABLE_KEY');

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Required Supabase variables are missing.');
  process.exit(1);
}

console.log('Running Meal Rescue API tests...\n');

const result = spawnSync(
  'npx',
  [
    'newman',
    'run',
    collectionPath,
    '--env-var',
    'baseUrl=http://localhost:5000',
    '--env-var',
    `supabaseUrl=${supabaseUrl}`,
    '--env-var',
    `supabaseKey=${supabaseKey}`
  ],
  {
    stdio: 'inherit',
    shell: process.platform === 'win32'
  }
);

if (result.error) {
  console.error('Failed to start Newman:', result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
