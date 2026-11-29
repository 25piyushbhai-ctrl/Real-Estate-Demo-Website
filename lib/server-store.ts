import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  DEFAULT_BRAND_CONFIG,
  SEED_INSIGHTS,
  SEED_PROJECTS,
  SEED_PROPERTIES,
} from './seed-data';
import type {
  BrandConfig,
  Enquiry,
  InsightArticle,
  ProjectItem,
  Property,
} from './types';

export interface NewsletterRecord {
  id: string;
  email: string;
  createdAt: string;
}

export interface PersistedStore {
  properties: Property[];
  projects: ProjectItem[];
  insights: InsightArticle[];
  enquiries: Enquiry[];
  subscribers: NewsletterRecord[];
  brandConfig: BrandConfig;
  adminCredential?: {
    salt: string;
    hash: string;
    claimedAt: string;
  };
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

// Process-scoped signing secret: reads SESSION_SECRET or falls back to ephemeral secure random bytes.
const FALLBACK_SIGNING_SECRET = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  return envSecret && envSecret.length >= 16 ? envSecret : FALLBACK_SIGNING_SECRET;
}

function getDefaultStore(): PersistedStore {
  return {
    properties: SEED_PROPERTIES,
    projects: SEED_PROJECTS,
    insights: SEED_INSIGHTS,
    enquiries: [],
    subscribers: [],
    brandConfig: DEFAULT_BRAND_CONFIG,
  };
}

async function ensureStoreFile(): Promise<PersistedStore> {
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path configuration.');
  }
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    const defaults = getDefaultStore();
    return {
      properties: Array.isArray(parsed.properties) ? parsed.properties : defaults.properties,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      insights: Array.isArray(parsed.insights) ? parsed.insights : defaults.insights,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      brandConfig: {
        ...defaults.brandConfig,
        ...(parsed.brandConfig ?? {}),
      },
      adminCredential: parsed.adminCredential,
    };
  } catch {
    const defaults = getDefaultStore();
    await writeStore(defaults);
    return defaults;
  }
}

export async function readStore(): Promise<PersistedStore> {
  return ensureStoreFile();
}

export async function writeStore(store: PersistedStore): Promise<void> {
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path configuration.');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${STORE_PATH}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  await fs.rename(tmpPath, STORE_PATH);
}

// --- Secure Admin Authentication ---

export function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE ?? '').trim();
}

export async function getAdminAuthMode(): Promise<'env' | 'claimed' | 'unclaimed'> {
  if (getEnvAdminPasscode().length > 0) {
    return 'env';
  }
  const store = await readStore();
  return store.adminCredential ? 'claimed' : 'unclaimed';
}

function hashPassword(password: string, saltHex: string): string {
  return crypto.scryptSync(password, saltHex, 64).toString('hex');
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function claimInitialAdminPassword(password: string): Promise<{
  ok: boolean;
  error?: string;
}> {
  if (getEnvAdminPasscode().length > 0) {
    return {
      ok: false,
      error: 'Admin passcode is managed via environment configuration.',
    };
  }
  if (password.length < 8 || password.length > 128) {
    return {
      ok: false,
      error: 'Please choose an admin password between 8 and 128 characters.',
    };
  }
  const store = await readStore();
  if (store.adminCredential) {
    return {
      ok: false,
      error: 'Admin access has already been claimed. Please sign in with your password.',
    };
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(password, salt);
  store.adminCredential = {
    salt,
    hash,
    claimedAt: new Date().toISOString(),
  };
  await writeStore(store);
  return { ok: true };
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const envPasscode = getEnvAdminPasscode();
  if (envPasscode.length > 0) {
    return safeEqualStrings(password, envPasscode);
  }
  const store = await readStore();
  if (!store.adminCredential) {
    return false;
  }
  const derived = hashPassword(password, store.adminCredential.salt);
  return safeEqualStrings(derived, store.adminCredential.hash);
}

interface TokenPayload {
  role: 'admin';
  iat: number;
  exp: number;
}

export function issueAdminToken(): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: TokenPayload = {
    role: 'admin',
    iat: now,
    exp: now + 60 * 60 * 12, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminBearerHeader(authHeader: string | null): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  if (!safeEqualStrings(sig, expectedSig)) {
    return false;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as TokenPayload;
    const now = Math.floor(Date.now() / 1000);
    return payload.role === 'admin' && typeof payload.exp === 'number' && payload.exp > now;
  } catch {
    return false;
  }
}
