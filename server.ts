import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import crypto from 'crypto';
import os from 'os';
import { existsSync } from 'fs';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, 'dist');
const distIndexPath = path.resolve(distDir, 'index.html');
const isProd =
  process.env.NODE_ENV === 'production' ||
  (process.env.NODE_ENV !== 'development' && existsSync(distIndexPath));

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

const port =
  isProd && process.env.PORT
    ? parseInt(process.env.PORT, 10)
    : 3000;

// ==========================================
// 0. Cryptographic Keys & Password Hashing (scrypt)
// ==========================================
interface ScryptCredentials {
  salt: Buffer;
  hash: Buffer;
}

function parseScryptHash(raw: string): ScryptCredentials | null {
  const parts = raw.trim().split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return null;
  try {
    const salt = Buffer.from(parts[1], 'hex');
    const hash = Buffer.from(parts[2], 'hex');
    if (salt.length < 16 || hash.length < 32) return null;
    return { salt, hash };
  } catch {
    return null;
  }
}

function buildAdminCredentials(): ScryptCredentials | null {
  const envHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (envHash) {
    const parsed = parseScryptHash(envHash);
    if (parsed) return parsed;
    console.error('[SECURITY_CONFIG] Invalid ADMIN_PASSWORD_HASH format. Expected scrypt:<saltHex>:<hashHex>.');
  }

  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (envPassword && envPassword.length >= 8) {
    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(envPassword, salt, 64);
    return { salt, hash };
  }

  if (envPassword && envPassword.length < 8) {
    console.error('[SECURITY_CONFIG] ADMIN_PASSWORD ignored because it is shorter than 8 characters.');
  }

  return null;
}

const ADMIN_CREDENTIALS = buildAdminCredentials();

// Never reuse ADMIN_PASSWORD as cookie signing secret.
const SESSION_HMAC_SECRET =
  process.env.ADMIN_SECRET && process.env.ADMIN_SECRET.trim().length >= 16
    ? process.env.ADMIN_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const ADMIN_SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const CSRF_TOKEN_TTL_MS = 12 * 60 * 60 * 1000;
const ADMIN_SESSION_COOKIE = 'qc_admin_session';
const CSRF_COOKIE = 'qc_csrf';

// ==========================================
// 1. Security Audit Logger (No Secret Leakage)
// ==========================================
function getClientIp(req: express.Request): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim().slice(0, 64);
  }
  return (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);
}

function logSecurityEvent(
  event: string,
  req: express.Request,
  details?: Record<string, string | number | boolean | undefined>
): void {
  const entry = {
    ts: new Date().toISOString(),
    event,
    ip: getClientIp(req),
    method: req.method,
    path: req.path,
    ua: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'].slice(0, 120) : 'unknown',
    ...(details || {}),
  };
  console.warn('[SECURITY_AUDIT]', JSON.stringify(entry));
}

// ==========================================
// 2. HTTPS Enforcement & Security Headers
// ==========================================
function isHttpsRequest(req: express.Request): boolean {
  if (req.secure) return true;
  const proto = req.headers['x-forwarded-proto'];
  if (typeof proto === 'string') {
    return proto.split(',')[0].trim().toLowerCase() === 'https';
  }
  return false;
}

function getRequestHost(req: express.Request): string {
  const xfHost = req.headers['x-forwarded-host'];
  const raw = typeof xfHost === 'string' && xfHost.trim() ? xfHost.split(',')[0].trim() : req.headers.host || '';
  return raw.toLowerCase();
}

function isLocalhostHost(host: string): boolean {
  const clean = host.split(':')[0];
  return clean === 'localhost' || clean === '127.0.0.1' || clean === '[::1]';
}

app.use((req, res, next) => {
  const host = getRequestHost(req);
  const httpsReq = isHttpsRequest(req);
  const xfProto =
    typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim().toLowerCase()
      : '';

  // Enforce HTTPS only when traffic arrived via an external HTTP proxy (never break internal container health probes)
  if (isProd && xfProto === 'http' && host && !isLocalhostHost(host) && req.path !== '/api/health') {
    res.redirect(301, `https://${host}${req.originalUrl}`);
    return;
  }

  // Strict security headers
  if (isProd || httpsReq) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

  const cspDirectives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "frame-ancestors 'self' https://aistudio.google.com https://*.aistudio.google.com https://*.googleusercontent.com",
    "frame-src 'self' https://www.youtube-nocookie.com https://youtube-nocookie.com",
    `script-src 'self' 'unsafe-inline'${!isProd ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https://img.youtube.com https://i.ytimg.com",
    "media-src 'self' data: blob:",
    `connect-src 'self' data: blob: https://fonts.googleapis.com https://fonts.gstatic.com${!isProd ? ' ws: wss:' : ''}`,
    "worker-src 'self' blob:",
  ];
  if (isProd && httpsReq) {
    cspDirectives.push('upgrade-insecure-requests');
  }
  res.setHeader('Content-Security-Policy', cspDirectives.join('; '));

  next();
});

// ==========================================
// 3. Block Sensitive / Exposed Files
// ==========================================
const BLOCKED_EXACT_PATHS = new Set([
  '/server.ts',
  '/vite.config.ts',
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/tsconfig.json',
  '/firebase-blueprint.json',
  '/pubspec.yaml',
  '/.complaints_store.json',
  '/metadata.json',
]);

app.use((req, res, next) => {
  let decodedPath = req.path;
  try {
    decodedPath = decodeURIComponent(req.path);
  } catch {
    res.status(400).json({ error: 'Malformed request path' });
    return;
  }

  const lower = decodedPath.toLowerCase();
  const segments = lower.split('/').filter(Boolean);

  const hasHiddenDotSegment = segments.some(
    (seg) => seg.startsWith('.') && seg !== '.well-known'
  );
  const isBackupOrConfigExt =
    /\.(env|bak|old|sql|backup\.tsx|backup\.ts|backup\.json|log|pem|key)$/i.test(lower) ||
    lower.includes('.env');
  const isLegacyFlutterOrServerSource =
    lower === '/lib' ||
    lower.startsWith('/lib/') ||
    (isProd && (lower === '/src' || lower.startsWith('/src/')));

  if (
    hasHiddenDotSegment ||
    BLOCKED_EXACT_PATHS.has(lower) ||
    isBackupOrConfigExt ||
    isLegacyFlutterOrServerSource
  ) {
    logSecurityEvent('blocked_sensitive_path', req, { targetPath: decodedPath.slice(0, 120) });
    res.status(404).send('Not found');
    return;
  }

  next();
});

// ==========================================
// 4. Strict CORS & Trusted Origin Helpers
// ==========================================
function getAllowedOriginSet(req: express.Request): Set<string> {
  const allowed = new Set<string>();
  const host = getRequestHost(req);
  if (host) {
    allowed.add(`https://${host}`);
    if (!isProd || isLocalhostHost(host)) {
      allowed.add(`http://${host}`);
    }
  }

  const envOrigins = [
    ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : []),
    process.env.APP_URL || '',
  ];

  for (const raw of envOrigins) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      allowed.add(parsed.origin.toLowerCase());
    } catch {
      // Ignore malformed env origins
    }
  }

  return allowed;
}

function isOriginAllowed(originHeader: string, req: express.Request): boolean {
  try {
    const parsed = new URL(originHeader);
    return getAllowedOriginSet(req).has(parsed.origin.toLowerCase());
  } catch {
    return false;
  }
}

app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  if (typeof origin === 'string' && origin.trim()) {
    if (!isOriginAllowed(origin.trim(), req)) {
      logSecurityEvent('cors_origin_rejected', req, { origin: origin.slice(0, 120) });
      res.status(403).json({ error: 'Origin not allowed by CORS policy' });
      return;
    }
    res.setHeader('Access-Control-Allow-Origin', origin.trim());
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-CSRF-Token');
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  next();
});

// ==========================================
// 5. Rate Limiting Middleware (HTTP 429)
// ==========================================
interface RateBucket {
  count: number;
  resetAt: number;
}

function createRateLimiter(options: {
  name: string;
  windowMs: number;
  maxRequests: number;
}) {
  const buckets = new Map<string, RateBucket>();

  setInterval(() => {
    const now = Date.now();
    for (const [k, b] of buckets.entries()) {
      if (b.resetAt <= now) {
        buckets.delete(k);
      }
    }
  }, Math.min(options.windowMs, 5 * 60 * 1000)).unref();

  return (req: express.Request, res: express.Response, next: express.NextFunction): void => {
    const now = Date.now();
    const key = `${options.name}:${getClientIp(req)}`;
    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + options.windowMs };
      buckets.set(key, bucket);
    }

    bucket.count += 1;
    const remaining = Math.max(0, options.maxRequests - bucket.count);
    const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));

    res.setHeader('X-RateLimit-Limit', String(options.maxRequests));
    res.setHeader('X-RateLimit-Remaining', String(remaining));
    res.setHeader('X-RateLimit-Reset', String(Math.ceil(bucket.resetAt / 1000)));

    if (bucket.count > options.maxRequests) {
      res.setHeader('Retry-After', String(retryAfterSec));
      logSecurityEvent('rate_limit_exceeded', req, {
        limiter: options.name,
        retryAfterSec,
      });
      res.status(429).json({
        error: 'Too many requests. Please slow down and try again shortly.',
        retryAfterSec,
      });
      return;
    }

    next();
  };
}

const globalApiLimiter = createRateLimiter({
  name: 'api_global',
  windowMs: 60 * 1000,
  maxRequests: 120,
});
const loginRateLimiter = createRateLimiter({
  name: 'admin_login',
  windowMs: 15 * 60 * 1000,
  maxRequests: 5,
});
const complaintsWriteLimiter = createRateLimiter({
  name: 'complaints_write',
  windowMs: 15 * 60 * 1000,
  maxRequests: 10,
});
const aiPublicLimiter = createRateLimiter({
  name: 'ai_public',
  windowMs: 10 * 60 * 1000,
  maxRequests: 20,
});
const aiAdminLimiter = createRateLimiter({
  name: 'ai_admin',
  windowMs: 15 * 60 * 1000,
  maxRequests: 30,
});

app.use('/api', (req, res, next) => {
  if (req.path === '/health') {
    next();
    return;
  }
  globalApiLimiter(req, res, next);
});

// Parse JSON body with explicit size ceiling & syntax error handling
app.use(express.json({ limit: '8mb' }));
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    logSecurityEvent('malformed_json_payload', req);
    res.status(400).json({ error: 'Invalid JSON request payload' });
    return;
  }
  if (err?.type === 'entity.too.large') {
    logSecurityEvent('payload_too_large', req);
    res.status(413).json({ error: 'Request payload exceeds maximum allowed size' });
    return;
  }
  next(err);
});

// ==========================================
// 6. Cookie Parsing, Server-Side Sessions & CSRF Protection
// ==========================================
function parseCookies(req: express.Request): Map<string, string> {
  const map = new Map<string, string>();
  const raw = req.headers.cookie;
  if (typeof raw !== 'string' || !raw) return map;

  for (const part of raw.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    try {
      map.set(key, decodeURIComponent(val));
    } catch {
      map.set(key, val);
    }
  }
  return map;
}

function buildCookieHeader(
  name: string,
  value: string,
  req: express.Request,
  maxAgeSec: number
): string {
  const httpsReq = isHttpsRequest(req);
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${Math.max(0, Math.floor(maxAgeSec))}`,
    // Cross-site iframes (e.g. AI Studio preview) require SameSite=None + Secure over HTTPS.
    httpsReq ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (httpsReq) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

function appendSetCookie(res: express.Response, cookieString: string): void {
  const prev = res.getHeader('Set-Cookie');
  if (!prev) {
    res.setHeader('Set-Cookie', cookieString);
  } else if (Array.isArray(prev)) {
    res.setHeader('Set-Cookie', [...prev, cookieString]);
  } else {
    res.setHeader('Set-Cookie', [String(prev), cookieString]);
  }
}

interface AdminSessionRecord {
  id: string;
  role: 'admin';
  iat: number;
  exp: number;
}

const adminSessions = new Map<string, AdminSessionRecord>();

setInterval(() => {
  const now = Date.now();
  for (const [id, rec] of adminSessions.entries()) {
    if (rec.exp <= now) {
      adminSessions.delete(id);
    }
  }
}, 15 * 60 * 1000).unref();

function hmacSign(value: string, purpose: string): string {
  return crypto
    .createHmac('sha256', SESSION_HMAC_SECRET)
    .update(`${purpose}:${value}`)
    .digest('base64url');
}

function safeEqualStrings(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  return aBuf.length === bBuf.length && crypto.timingSafeEqual(aBuf, bBuf);
}

function signCookieValue(payload: string, purpose: string): string {
  return `${payload}.${hmacSign(payload, purpose)}`;
}

function verifySignedCookieValue(raw: string | undefined, purpose: string): string | null {
  if (typeof raw !== 'string') return null;
  const dotIdx = raw.lastIndexOf('.');
  if (dotIdx <= 0) return null;
  const payload = raw.slice(0, dotIdx);
  const sig = raw.slice(dotIdx + 1);
  if (!payload || !sig) return null;
  const expectedSig = hmacSign(payload, purpose);
  return safeEqualStrings(sig, expectedSig) ? payload : null;
}

function getActiveAdminSession(req: express.Request): AdminSessionRecord | null {
  const cookies = parseCookies(req);
  const rawSessionCookie = cookies.get(ADMIN_SESSION_COOKIE);
  const sessionId = verifySignedCookieValue(rawSessionCookie, 'admin_session');
  if (!sessionId) return null;

  const session = adminSessions.get(sessionId);
  if (!session) return null;
  if (session.exp <= Date.now()) {
    adminSessions.delete(sessionId);
    return null;
  }
  return session;
}

function issueCsrfCookie(req: express.Request, res: express.Response): string {
  const token = crypto.randomBytes(32).toString('base64url');
  const signed = signCookieValue(token, 'csrf');
  appendSetCookie(
    res,
    buildCookieHeader(CSRF_COOKIE, signed, req, Math.floor(CSRF_TOKEN_TTL_MS / 1000))
  );
  return token;
}

app.get('/api/csrf-token', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const cookies = parseCookies(req);
  const existing = verifySignedCookieValue(cookies.get(CSRF_COOKIE), 'csrf');
  if (existing) {
    res.json({ csrfToken: existing });
    return;
  }
  const csrfToken = issueCsrfCookie(req, res);
  res.json({ csrfToken });
});

function verifyCsrfAndOrigin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    next();
    return;
  }

  // 1. Validate browser Fetch Metadata if provided
  const secFetchSite = req.headers['sec-fetch-site'];
  if (typeof secFetchSite === 'string' && secFetchSite.toLowerCase() === 'cross-site') {
    logSecurityEvent('csrf_cross_site_blocked', req);
    res.status(403).json({ error: 'Cross-site state mutation blocked', code: 'ORIGIN_BLOCKED' });
    return;
  }

  // 2. Validate Origin / Referer against trusted host & ALLOWED_ORIGINS
  const origin = req.headers.origin;
  const referer = req.headers.referer;
  if (typeof origin === 'string' && origin.trim()) {
    if (!isOriginAllowed(origin.trim(), req)) {
      logSecurityEvent('csrf_origin_mismatch', req, { origin: origin.slice(0, 120) });
      res.status(403).json({ error: 'Untrusted request origin', code: 'ORIGIN_BLOCKED' });
      return;
    }
  } else if (typeof referer === 'string' && referer.trim()) {
    if (!isOriginAllowed(referer.trim(), req)) {
      logSecurityEvent('csrf_referer_mismatch', req, { referer: referer.slice(0, 120) });
      res.status(403).json({ error: 'Untrusted request referer', code: 'ORIGIN_BLOCKED' });
      return;
    }
  }

  // 3. Validate signed Double-Submit CSRF Token
  const cookies = parseCookies(req);
  const cookieToken = verifySignedCookieValue(cookies.get(CSRF_COOKIE), 'csrf');
  const headerToken =
    typeof req.headers['x-csrf-token'] === 'string' ? req.headers['x-csrf-token'].trim() : '';

  if (!cookieToken || !headerToken || !safeEqualStrings(cookieToken, headerToken)) {
    logSecurityEvent('csrf_token_invalid', req);
    res.status(403).json({ error: 'Invalid or missing CSRF token', code: 'CSRF_INVALID' });
    return;
  }

  next();
}

app.use('/api', verifyCsrfAndOrigin);

function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const session = getActiveAdminSession(req);
  if (!session || session.role !== 'admin') {
    logSecurityEvent('unauthorized_admin_access', req);
    res.status(401).json({ error: 'Admin authorization required' });
    return;
  }
  next();
}

// ==========================================
// 7. Shared Input Validation & Sanitization Helpers
// ==========================================
const CONTROL_CHARS_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_RE, '').trim().slice(0, maxLen);
}

const VALID_COMPLAINT_CATEGORIES = new Set([
  'ui_layout',
  '3d_model',
  'scientific_data',
  'navigation_bug',
  'other',
]);

const SAFE_COMPLAINT_ID_RE = /^[a-zA-Z0-9_-]{6,64}$/;

// Shared Gemini client utility on the server (API key stays strictly server-side)
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// ==========================================
// 8. AI API Routes (Admin-Locked + Public Lab Specialist)
// ==========================================
app.post('/api/ai/generate-component', requireAdmin, aiAdminLimiter, async (req, res) => {
  const prompt = sanitizeText(req.body?.prompt, 1500);
  const instrumentName = sanitizeText(req.body?.instrumentName, 160) || 'HPLC';

  if (!prompt || prompt.length < 2) {
    res.status(400).json({ error: 'A valid component prompt (2-1500 chars) is required' });
    return;
  }

  try {
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API Key is not configured on the server. Please check environment variables.',
      });
      return;
    }

    const systemInstruction = `You are an expert scientific analytical instrumentation engineer, laboratory equipment specialist, and technical writer.
Your job is to generate rich, production-grade, highly accurate scientific encyclopedia data for an analytical laboratory instrument component.
The instrument context is: "${instrumentName}".
The user wants to generate: "${prompt}".

You MUST return a JSON object with this exact structure:
{
  "id": "unique_snake_case_id",
  "nameEn": "English scientific name",
  "nameAr": "الاسم العلمي باللغة العربية الفصحى",
  "subtitleEn": "English subtitle (e.g., Optical Bench & Photodiode Array)",
  "subtitleAr": "العنوان الفرعي بالعربية",
  "roleType": "core" or "optional_config",
  "visualKey": one of ["detector", "pump_module", "column", "autosampler", "degasser", "column_oven", "mixer", "mobile_phase", "waste_system", "workstation", "flow_cell", "pump_head", "plunger", "pump_seal"],
  "descriptionEn": "Detailed technical overview in English (2-3 paragraphs)",
  "descriptionAr": "نظرة عامة تقنية مفصلة وشاملة بالعربية الفصحى (فقرتين إلى 3 فقرات علمية دقيقة)",
  "informationSections": [
    {
      "id": "definition",
      "labelEn": "Definition & Purpose",
      "labelAr": "التعريف والهدف التحليلي",
      "iconName": "Info",
      "titleEn": "Definition and Analytical Role",
      "titleAr": "التعريف والدور التحليلي الدقيق",
      "briefEn": "Short summary of what it is",
      "briefAr": "ملخص علمي موجز للتعريف",
      "explanationEn": "Full in-depth scientific explanation in English",
      "explanationAr": "شرح علمي مفصل باللغة العربية",
      "bulletPointsEn": ["Key technical point 1", "Key technical point 2"],
      "bulletPointsAr": ["نقطة تقنية رئيسية 1", "نقطة تقنية رئيسية 2"]
    },
    {
      "id": "how_it_works",
      "labelEn": "Mechanism of Action",
      "labelAr": "آلية العمل الفيزيائية والتشغيل",
      "iconName": "Activity",
      "titleEn": "Physical & Operational Principles",
      "titleAr": "المبادئ الفيزيائية والميكانيكية للتشغيل",
      "briefEn": "How this component works step by step",
      "briefAr": "كيف يعمل هذا المكون خطوة بخطوة بالتفصيل",
      "explanationEn": "Detailed operational mechanics",
      "explanationAr": "شرح تفصيلي لآلية العمل الحركية أو البصرية أو الهيدروليكية",
      "bulletPointsEn": ["Operational step 1", "Operational step 2"],
      "bulletPointsAr": ["خطوة تشغيلية 1", "خطوة تشغيلية 2"]
    },
    {
      "id": "main_parts",
      "labelEn": "Internal Sub-Components",
      "labelAr": "الأجزاء والمكونات الداخلية",
      "iconName": "Layers",
      "titleEn": "Internal Engineering Assembly",
      "titleAr": "التكوين الهندسي والميكانيكي الداخلي",
      "briefEn": "Overview of subcomponents and materials",
      "briefAr": "نظرة عامة على الأجزاء الداخلية والمواد المصنوعة منها",
      "explanationEn": "Detailed breakdown of internal construction and materials (SUS316L, PEEK, Sapphire, Quartz, PTFE)",
      "explanationAr": "تفكيك وشرح دقيق للأجزاء الداخلية والمواد عالية التحمل",
      "bulletPointsEn": ["Subpart A", "Subpart B", "Subpart C"],
      "bulletPointsAr": ["جزء داخلي 1", "جزء داخلي 2", "جزء داخلي 3"]
    },
    {
      "id": "common_problems",
      "labelEn": "Troubleshooting & Failures",
      "labelAr": "الأعطال الشائعة واستكشاف الأخطاء",
      "iconName": "AlertTriangle",
      "titleEn": "Diagnostic Troubleshooting Guide",
      "titleAr": "دليل التشخيص المخبري واستكشاف الأعطال وحلها",
      "briefEn": "Common operational failures and systematic remediation",
      "briefAr": "أبرز الأعطال التشغيلية وطرق التعامل السريع معها",
      "explanationEn": "Comprehensive troubleshooting guide for laboratory analysts and qualification engineers",
      "explanationAr": "دليل تشخيصي شامل للأعطال المحتملة والأسباب الجذرية وخطوات الحل",
      "troubleshooting": [
        {
          "problem": "Problem 1 in English",
          "problemAr": "المشكلة 1 بالعربية",
          "possibleCauses": ["Cause 1", "Cause 2"],
          "possibleCausesAr": ["السبب المحتمل 1", "السبب المحتمل 2"],
          "consequences": ["Impact on chromatographic run"],
          "consequencesAr": ["التأثير على النتائج والفصل الكروماتوغرافي"],
          "verificationSteps": ["Step 1 to fix", "Step 2 to verify"],
          "verificationStepsAr": ["خطوة الفحص والحل 1", "خطوة الفحص والحل 2"]
        }
      ]
    },
    {
      "id": "maintenance",
      "labelEn": "Preventive Maintenance",
      "labelAr": "الصيانة الوقائية والدورية",
      "iconName": "Wrench",
      "titleEn": "SOP Maintenance Protocols",
      "titleAr": "إجراءات الصيانة التشغيلية القياسية (SOP)",
      "briefEn": "Routine preventative maintenance schedule",
      "briefAr": "جدول الصيانة الدورية وتغيير القطع الاستهلاكية",
      "explanationEn": "Step by step maintenance requirements and SOP guidelines",
      "explanationAr": "إرشادات الصيانة الدورية والمعايرة والتنظيف",
      "bulletPointsEn": ["Maintenance rule 1", "Maintenance rule 2"],
      "bulletPointsAr": ["إجراء صيانة 1", "إجراء صيانة 2"]
    },
    {
      "id": "safety",
      "labelEn": "Laboratory Safety",
      "labelAr": "إرشادات السلامة والأمان المهني",
      "iconName": "Shield",
      "titleEn": "Safety Protocols & Chemical Hazards",
      "titleAr": "بروتوكولات الأمان والسلامة الكيميائية والفيزيائية",
      "briefEn": "Key safety precautions for operators",
      "briefAr": "احتياطات السلامة الأساسية للمحللين والفنيين",
      "explanationEn": "Hazards (high pressure, toxic solvents, UV radiation, high voltage, pinch points) and PPE requirements",
      "explanationAr": "المخاطر (الضغط العالي، المذيبات السامة، إشعاع UV، الجهد الكهربائي) ومعدات الحماية الشخصية المطلوبة",
      "bulletPointsEn": ["Safety rule 1", "Safety rule 2"],
      "bulletPointsAr": ["قاعدة سلامة 1", "قاعدة سلامة 2"]
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Generate complete scientific data for this laboratory component: "${prompt}" in the instrument "${instrumentName}".`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    logSecurityEvent('ai_generate_component', req, { instrumentName });
    res.json(parsed);
  } catch (error: any) {
    console.error('Error generating component with Gemini, using scientific template fallback:', error?.message || error);
    const slug = prompt.toLowerCase().replace(/[^a-z0-9]/g, '_').slice(0, 24) || 'custom_component';
    const fallbackComponent = {
      id: `${slug}_${Date.now()}`,
      nameEn: prompt,
      nameAr: `${prompt} (مكون تحليلي مخبري)`,
      subtitleEn: 'High Precision Laboratory Analytical Module',
      subtitleAr: 'وحدة تحليلية متقدمة لضبط الجودة الكروماتوغرافية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn: `${prompt} is a specialized analytical module engineered to deliver superior sensitivity, high stability, and seamless integration within automated HPLC and QC workflows.`,
      descriptionAr: `يمثل ${prompt} وحدة متخصصة عالية الدقة تم تصميمها لتوفير حساسية فائقة واستقرار تشغيلي ضمن منظومة التحاليل الكروماتوغرافية وضبط الجودة QC.`,
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition & Role',
          labelAr: 'التعريف والدور التحليلي',
          iconName: 'Info',
          titleEn: `Definition of ${prompt}`,
          titleAr: `التعريف العلمي والدور في منظومة التحليل`,
          briefEn: 'Core operational definition and functional significance.',
          briefAr: 'التعريف الجوهري والأهمية الوظيفية داخل النظام المخبري.',
          explanationEn: `${prompt} functions as an indispensable element in analytical qualification, ensuring reproducibility and precise signal acquisition.`,
          explanationAr: `يعمل هذا المكون كعنصر محوري في التأهيل التحليلي والتحقق من كفاءة القياس واستقرار النتائج.`,
          bulletPointsEn: ['High-throughput compatibility', 'Chemical resistance SUS316L/PEEK'],
          bulletPointsAr: ['توافق تام مع الضغط العالي والتدفق المستمر', 'مقاومة تآكل كيميائي عالية للمذيبات'],
        },
        {
          id: 'how_it_works',
          labelEn: 'Mechanism of Action',
          labelAr: 'آلية العمل والتشغيل',
          iconName: 'Activity',
          titleEn: 'Operating Principle',
          titleAr: 'المبدأ الفيزيائي والميكانيكي للتشغيل',
          briefEn: 'Step-by-step physical and operational workflow.',
          briefAr: 'خطوات التشغيل الحركي والفيزيائي بالتفصيل.',
          explanationEn: 'Operates via controlled hydraulic and optical parameters with dynamic baseline tracking.',
          explanationAr: 'يعمل عبر ضبط دقيق للبارامترات الهيدروليكية أو البصرية مع تتبع حي لخط الأساس.',
          bulletPointsEn: ['Linear response range', 'Micro-volume internal dead volume'],
          bulletPointsAr: ['استجابة خطية واسعة', 'حجم ميت داخلي فائق الصغر لتجنب اتساع القمم'],
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Guide',
          labelAr: 'استكشاف الأخطاء والأعطال',
          iconName: 'AlertTriangle',
          titleEn: 'Diagnostic Troubleshooting',
          titleAr: 'دليل التشخيص واستكشاف الأعطال الشائعة',
          briefEn: 'Identification of operational issues and corrective actions.',
          briefAr: 'تحديد الأعطال التشغيلية وطرق الحل والتحقق الفوري.',
          explanationEn: 'Systematic troubleshooting procedures according to laboratory SOP guidelines.',
          explanationAr: 'إجراءات منهجية لاستكشاف الأعطال وفق بروتوكولات SOP المعتمدة.',
          troubleshooting: [
            {
              problem: 'Pressure elevation or baseline noise',
              problemAr: 'ارتفاع الضغط أو ضجيج في خط الأساس',
              possibleCauses: ['Particulate clogging', 'Micro-bubbles in line'],
              possibleCausesAr: ['انسداد جزئي بالجسيمات', 'وجود فقاعات هواء ميكروية'],
              consequences: ['Retention time shift', 'Loss of resolution'],
              consequencesAr: ['تغير زمن الاستبقاء', 'انخفاض دقة الفصل والقمم'],
              verificationSteps: ['Flush with 50/50 Isopropanol/Water', 'Check frit seals'],
              verificationStepsAr: ['الغسيل بمزيج ماء وإيزوبروبانول', 'فحص الحلقات وسلامة الفلاتر'],
            },
          ],
        },
        {
          id: 'maintenance',
          labelEn: 'Maintenance & SOP',
          labelAr: 'الصيانة الوقائية وSOP',
          iconName: 'Wrench',
          titleEn: 'Routine Preventive Maintenance',
          titleAr: 'جدول الصيانة الدورية وتغيير الاستهلاكيات',
          briefEn: 'Inspection schedule and cleaning procedures.',
          briefAr: 'جدول الفحص الدوري والتنظيف المعتمد.',
          explanationEn: 'Requires periodic flushing, leak checks, and calibration validation.',
          explanationAr: 'يتطلب غسيلاً دورياً عند نهاية يوم العمل، واختبار التسريب الدوري.',
          bulletPointsEn: ['Daily solvent line rinse', 'Monthly seal integrity audit'],
          bulletPointsAr: ['شطف يومي لمسار المذيبات', 'فحص شهري لسلامة الإحكام والتسريب'],
        },
      ],
    };
    res.json(fallbackComponent);
  }
});

app.post('/api/ai/generate-instrument', requireAdmin, aiAdminLimiter, async (req, res) => {
  const prompt = sanitizeText(req.body?.prompt, 1500);
  if (!prompt || prompt.length < 2) {
    res.status(400).json({ error: 'A valid instrument prompt (2-1500 chars) is required' });
    return;
  }

  try {
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API Key is not configured on the server.',
      });
      return;
    }

    const systemInstruction = `You are a world-class laboratory equipment engineer and encyclopedia author.
Generate a complete, scientifically accurate instrument specification for an analytical instrument requested by the user: "${prompt}".

Return a JSON object with this exact structure:
{
  "id": "unique_snake_case_id",
  "nameEn": "Instrument Name in English (e.g., Gas Chromatography-Mass Spectrometry (GC-MS))",
  "nameAr": "اسم الجهاز باللغة العربية الفصحى",
  "techniqueEn": "Analytical Technique (e.g., Gas Phase Separation & Mass Spectrometric Detection)",
  "techniqueAr": "التقنية التحليلية بالعربية",
  "taglineEn": "Short scientific tagline in English",
  "taglineAr": "شعار علمي موجز بالعربية",
  "descriptionEn": "Comprehensive description in English (2-3 paragraphs)",
  "descriptionAr": "وصف علمي شامل بالعربية الفصحى (فقرتين إلى 3 فقرات)",
  "workflowStepsEn": [
    "1. Sample Preparation & Autosampling",
    "2. Chromatographic Separation",
    "3. High Sensitivity Detection",
    "4. Data Acquisition & Quantitation"
  ],
  "workflowStepsAr": [
    "1. تحضير العينة والحقن الآلي",
    "2. الفصل الكروماتوغرافي",
    "3. الكشف والتحسس عالي الدقة",
    "4. تسجيل البيانات والحساب الكمي"
  ],
  "components": [],
  "structuralHotspots": []
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Generate complete instrument encyclopedia data for: "${prompt}". Provide at least 4 detailed components.`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    logSecurityEvent('ai_generate_instrument', req);
    res.json(parsed);
  } catch (error: any) {
    console.error('Error generating instrument with Gemini, using scientific fallback:', error?.message || error);
    const slug = prompt.toLowerCase().replace(/[^a-z0-9]/g, '_').slice(0, 24) || 'custom_instrument';
    const fallbackInstrument = {
      id: `${slug}_${Date.now()}`,
      nameEn: prompt,
      nameAr: `${prompt} (نظام مخبري تحليلي)`,
      techniqueEn: 'Quantitative Analytical Laboratory Instrumentation',
      techniqueAr: 'تقنية القياس والتحليل المخبري لضبط الجودة',
      taglineEn: 'High Performance Analytical Qualification System',
      taglineAr: 'منظومة تأهيل وتحليل عالي الدقة للمختبرات الدوائية والبحثية',
      descriptionEn: `${prompt} represents an advanced laboratory system designed for qualitative and quantitative analytical determination with certified compliance.`,
      descriptionAr: `يمثل ${prompt} نظاماً مخبرياً متقدماً تم تطويره للتحاليل الكيفية والكمية مع الامتثال التام لمعايير الدساتير الدوائية العالمية.`,
      workflowStepsEn: [
        '1. Sample Injection & Conditioning',
        '2. Separation & Fractionation',
        '3. Detection & Signal Transduction',
        '4. Quantitation & Reporting',
      ],
      workflowStepsAr: [
        '1. حقن العينة والتهيئة الفيزيائية',
        '2. الفصل وتوزيع المكونات',
        '3. التحسس وتحويل الإشارة',
        '4. الحساب الكمي وإصدار التقارير',
      ],
      components: [],
      structuralHotspots: [],
    };
    res.json(fallbackInstrument);
  }
});

app.post('/api/ai/refine-text', requireAdmin, aiAdminLimiter, async (req, res) => {
  const text = sanitizeText(req.body?.text, 5000);
  const fieldName = sanitizeText(req.body?.fieldName, 80) || 'General';
  const rawAction = sanitizeText(req.body?.action, 32) || 'enhance';
  const action = ['enhance', 'translate', 'summarize', 'expand'].includes(rawAction)
    ? rawAction
    : 'enhance';

  if (!text) {
    res.status(400).json({ error: 'Text (1-5000 chars) is required' });
    return;
  }

  try {
    if (!ai) {
      res.json({ improvedEn: text, improvedAr: text });
      return;
    }

    const systemInstruction = `You are a professional scientific editor and bilingual translator specializing in analytical chemistry and pharmaceutical QC instruments.
Action: "${action}".
Field: "${fieldName}".
Given the input text, provide a refined, academically sound, clear version.
Return a JSON object:
{
  "improvedEn": "Polished English version",
  "improvedAr": "النسخة العربية المصقولة والدقيقة علمياً"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Improve and translate this text: "${text}"`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const result = response.text || '{}';
    res.json(JSON.parse(result));
  } catch (error: any) {
    console.error('Error refining text with Gemini, returning input:', error?.message || error);
    res.json({ improvedEn: text, improvedAr: text });
  }
});

app.post('/api/ai/lab-specialist', aiPublicLimiter, async (req, res) => {
  const question = sanitizeText(req.body?.question, 1500);
  const instrumentName = sanitizeText(req.body?.instrumentName, 160) || 'Analytical Instrument';
  const componentName = sanitizeText(req.body?.componentName, 160);
  const language = req.body?.language === 'en' ? 'en' : 'ar';

  if (!question || question.length < 2) {
    res.status(400).json({ error: 'A valid scientific question (2-1500 chars) is required' });
    return;
  }

  try {
    if (!ai) {
      res.json({
        answer:
          language === 'ar'
            ? `مرحباً بك! كخبير مختبرات تحليلي، جهاز ${instrumentName} يعتمد على المعايير الدستورية الصارمة (USP/EP/ASTM). يرجى مراجعة ضبط المعايير وتثبيت درجة الحرارة وسرعة التدفق لضمان دقة النتائج.`
            : `Welcome! As a laboratory specialist, the ${instrumentName} operates under strict pharmacopeia standards (USP/EP/ASTM). Please ensure proper flow calibration, baseline stabilization, and thermal equilibration.`,
        suggestedTopics:
          language === 'ar'
            ? ['معادلات الحساب والنمذجة', 'استكشاف الأخطاء وتأهيل الجهاز (IQ/OQ/PQ)', 'بروتوكولات الصيانة الدورية']
            : ['Calculation Equations', 'Troubleshooting & IQ/OQ/PQ', 'Preventative Maintenance'],
        keyEquationOrStandard: 'USP <621> / USP <711> / ISO 17025',
      });
      return;
    }

    const systemInstruction = `You are a distinguished Senior Analytical Chemistry Specialist, QC Laboratory Director, and Pharmaceutical Equipment Engineer.
You provide clear, engaging, highly educational, and scientifically accurate explanations for students, laboratory analysts, and researchers exploring analytical and physical testing laboratory instruments.
The active instrument is: "${instrumentName}"${componentName ? `, specifically inspecting the component: "${componentName}"` : ''}.
Target language: "${language === 'ar' ? 'Arabic (العربية الفصحى التعليمية الأنيقة)' : 'English'}".

Formatting & Tone rules:
- Provide a direct, crystal-clear, structured response with bullet points when explaining procedures.
- Mention relevant pharmacopeial standards (USP, EP, ASTM, ISO) or mathematical equations where applicable.
- Keep the explanation engaging, fun, and educational without overly verbose fluff.
- Output a JSON response with this exact structure:
{
  "answer": "Comprehensive, clear educational response in the requested language",
  "suggestedTopics": ["Follow-up question 1", "Follow-up question 2", "Follow-up question 3"],
  "keyEquationOrStandard": "Key equation, formula, or pharmacopeial chapter reference (e.g., USP <711> Noyes-Whitney, Rs = 2(tR2 - tR1)/(W1 + W2), etc.)"
}`;

    let responseText: string | null = null;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Student question: "${question}" about ${instrumentName}.`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        },
      });
      responseText = response.text || null;
    } catch (modelErr: any) {
      console.warn('Gemini 2.5 Flash fallback:', modelErr?.message || modelErr);
    }

    if (responseText) {
      try {
        const parsed = JSON.parse(responseText);
        res.json(parsed);
        return;
      } catch {
        // Fallback below
      }
    }

    const isAr = language === 'ar';
    res.json({
      answer: isAr
        ? `أهلاً بك! في مختبرات التحليل النوعي والكمي، يخضع جهاز ${instrumentName} لبروتوكولات دستور الأدوية الصارمة (مثل USP <41> / USP <621> / USP <711>). يُراعى دائماً إجراء المعايرة الروتينية اليومية، وتثبيت بيئة العمل بعيداً عن التيارات الهوائية والاهتزازات، ومراقبة خط الأساس لضمان أعلى مستويات الدقة وقابلية التكرار (Repeatability RSD < 1.0%).`
        : `Welcome! In analytical and physical testing labs, the ${instrumentName} operates under rigorous international standards (USP <41>, USP <621>, ISO 17025). Ensure routine daily verification, environmental stabilization (minimizing drafts and vibrations), and baseline calibration to ensure RSD < 1.0%.`,
      suggestedTopics: isAr
        ? ['بروتوكول المعايرة اليومية والتأهيل (OQ/PQ)', 'معايير دستور الأدوية وتحديد أقل وزن قياس (USP <41>)', 'استكشاف الأخطاء وتأثير العوامل البيئية']
        : ['Daily Calibration & OQ/PQ Qualification', 'Pharmacopeial Standards & Minimum Weight (USP <41>)', 'Troubleshooting & Environmental Factors'],
      keyEquationOrStandard:
        instrumentName.includes('ميزان') || instrumentName.toLowerCase().includes('balance')
          ? 'USP <41> / USP <1251> (Repeatability: 2s / m ≤ 0.10%, Acc: ±0.05%)'
          : 'USP <621> / USP <711> / ISO 17025',
    });
  } catch (error: any) {
    console.error('Error in lab-specialist assistant:', error?.message || error);
    const isAr = language === 'ar';
    res.json({
      answer: isAr
        ? 'تم استلام سؤالك العلمي. يوصى دائماً بمراجعة دليل تشغيل الجهاز القياسي (SOP) والتحقق من كفاءة خط الأساس والمعايرة الدورية للوصول لأعلى دقة قياس.'
        : 'Your scientific inquiry has been received. Always verify standard operating procedures (SOP), baseline stability, and regular calibration for optimum accuracy.',
      suggestedTopics: isAr
        ? ['طرق المعايرة والتحقق الدستوري', 'حل مشكلات الانجراف وارتفاع الضغط', 'تحضير المحاليل والعينات']
        : ['Calibration & Pharmacopeial Validation', 'Drift & Pressure Remediation', 'Sample & Mobile Phase Prep'],
      keyEquationOrStandard: 'USP / EP Quality Standards',
    });
  }
});

// ==========================================
// 9. Admin Auth Routes (scrypt + HttpOnly Cookie + Server Session Revocation)
// ==========================================
function verifyAdminPassword(candidate: string): boolean {
  if (!ADMIN_CREDENTIALS || !candidate || candidate.length > 256) return false;
  try {
    const derived = crypto.scryptSync(candidate, ADMIN_CREDENTIALS.salt, ADMIN_CREDENTIALS.hash.length);
    return (
      derived.length === ADMIN_CREDENTIALS.hash.length &&
      crypto.timingSafeEqual(derived, ADMIN_CREDENTIALS.hash)
    );
  } catch {
    return false;
  }
}

app.post('/api/admin/login', loginRateLimiter, (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (!ADMIN_CREDENTIALS) {
    logSecurityEvent('admin_login_unconfigured', req);
    res.status(503).json({
      error: 'Admin login is disabled because ADMIN_PASSWORD_HASH or ADMIN_PASSWORD is not configured on the server.',
      code: 'ADMIN_NOT_CONFIGURED',
    });
    return;
  }

  const rawPassword = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  if (!rawPassword || !verifyAdminPassword(rawPassword)) {
    logSecurityEvent('admin_login_failed', req);
    res.status(401).json({ error: 'Invalid admin password' });
    return;
  }

  // Revoke any previous session on rotation
  const prev = getActiveAdminSession(req);
  if (prev) {
    adminSessions.delete(prev.id);
  }

  const now = Date.now();
  const sessionId = crypto.randomBytes(24).toString('base64url');
  const record: AdminSessionRecord = {
    id: sessionId,
    role: 'admin',
    iat: now,
    exp: now + ADMIN_SESSION_TTL_MS,
  };
  adminSessions.set(sessionId, record);

  const signedSessionCookie = signCookieValue(sessionId, 'admin_session');
  appendSetCookie(
    res,
    buildCookieHeader(
      ADMIN_SESSION_COOKIE,
      signedSessionCookie,
      req,
      Math.floor(ADMIN_SESSION_TTL_MS / 1000)
    )
  );

  // Rotate CSRF token upon authentication
  const csrfToken = issueCsrfCookie(req, res);
  logSecurityEvent('admin_login_success', req);

  res.json({
    ok: true,
    expiresAt: record.exp,
    csrfToken,
  });
});

app.post('/api/admin/logout', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const existing = getActiveAdminSession(req);
  if (existing) {
    adminSessions.delete(existing.id);
    logSecurityEvent('admin_logout', req);
  }

  appendSetCookie(res, buildCookieHeader(ADMIN_SESSION_COOKIE, '', req, 0));
  const csrfToken = issueCsrfCookie(req, res);
  res.json({ ok: true, csrfToken });
});

app.get('/api/admin/session', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const session = getActiveAdminSession(req);
  res.json({
    authenticated: Boolean(session),
    configured: Boolean(ADMIN_CREDENTIALS),
    expiresAt: session?.exp,
  });
});

// ==========================================
// 10. Complaints Storage Outside Source Tree & Magic-Byte Upload Validation
// ==========================================
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(os.tmpdir(), 'qc_lab_runtime_data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const COMPLAINTS_STORE_PATH = path.join(DATA_DIR, 'complaints.json');

interface StoredComplaint {
  id: string;
  ticketCode: string;
  category: string;
  title: string;
  description: string;
  imageFileName?: string;
  imageMime?: string;
  imageName?: string;
  imageDataUrl?: string; // legacy compatibility if older store had embedded URL
  context?: {
    level?: number;
    labId?: string;
    labName?: string;
    roomId?: string;
    roomName?: string;
    instrumentId?: string;
    instrumentName?: string;
    is3DModalOpen?: boolean;
    language?: string;
  };
  status: 'received' | 'in_review' | 'resolved';
  createdAt: string;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB true decoded bytes

function detectMagicImageType(
  buf: Buffer
): { mime: string; ext: string } | null {
  if (buf.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { mime: 'image/png', ext: 'png' };
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }

  // GIF: GIF87a / GIF89a
  if (
    buf[0] === 0x47 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x38 &&
    (buf[4] === 0x37 || buf[4] === 0x39) &&
    buf[5] === 0x61
  ) {
    return { mime: 'image/gif', ext: 'gif' };
  }

  // WebP: RIFF....WEBP
  if (
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { mime: 'image/webp', ext: 'webp' };
  }

  return null;
}

async function ensureDataDirs(): Promise<void> {
  await fs.mkdir(UPLOADS_DIR, { recursive: true, mode: 0o700 });
}

async function readComplaintsStore(): Promise<StoredComplaint[]> {
  try {
    const raw = await fs.readFile(COMPLAINTS_STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeComplaintsStore(list: StoredComplaint[]): Promise<void> {
  await ensureDataDirs();
  const payload = JSON.stringify(list, null, 2);
  await fs.writeFile(COMPLAINTS_STORE_PATH, payload, { encoding: 'utf-8', mode: 0o600 });
}

function sanitizeComplaintContext(raw: unknown): StoredComplaint['context'] | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const obj = raw as Record<string, unknown>;
  const lvlNum = typeof obj.level === 'number' && Number.isInteger(obj.level) ? obj.level : undefined;
  return {
    level: lvlNum !== undefined && lvlNum >= 0 && lvlNum <= 4 ? lvlNum : undefined,
    labId: sanitizeText(obj.labId, 80) || undefined,
    labName: sanitizeText(obj.labName, 140) || undefined,
    roomId: sanitizeText(obj.roomId, 80) || undefined,
    roomName: sanitizeText(obj.roomName, 140) || undefined,
    instrumentId: sanitizeText(obj.instrumentId, 80) || undefined,
    instrumentName: sanitizeText(obj.instrumentName, 160) || undefined,
    is3DModalOpen: typeof obj.is3DModalOpen === 'boolean' ? obj.is3DModalOpen : undefined,
    language: obj.language === 'en' ? 'en' : obj.language === 'ar' ? 'ar' : undefined,
  };
}

function toAdminComplaintDto(item: StoredComplaint) {
  const { imageFileName, ...rest } = item;
  return {
    ...rest,
    imageUrl: imageFileName
      ? `/api/complaints/${encodeURIComponent(item.id)}/image`
      : item.imageDataUrl,
  };
}

// Admin-only: list all submitted complaints
app.get('/api/complaints', requireAdmin, async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const list = await readComplaintsStore();
    res.json({ complaints: list.map(toAdminComplaintDto) });
  } catch (err: any) {
    console.error('Failed to read complaints:', err?.message || err);
    res.status(500).json({ error: 'Failed to load complaints' });
  }
});

// Admin-only: serve uploaded screenshot safely from DATA_DIR/uploads
app.get('/api/complaints/:id/image', requireAdmin, async (req, res) => {
  const targetId = req.params.id;
  if (!SAFE_COMPLAINT_ID_RE.test(targetId)) {
    res.status(400).json({ error: 'Invalid complaint ID' });
    return;
  }

  try {
    const list = await readComplaintsStore();
    const record = list.find((c) => c.id === targetId);
    if (!record || !record.imageFileName) {
      res.status(404).json({ error: 'Attachment not found' });
      return;
    }

    const safeFileName = path.basename(record.imageFileName);
    const fullPath = path.resolve(UPLOADS_DIR, safeFileName);
    if (!fullPath.startsWith(path.resolve(UPLOADS_DIR) + path.sep)) {
      res.status(403).json({ error: 'Invalid attachment path' });
      return;
    }

    const fileBuf = await fs.readFile(fullPath);
    res.setHeader('Content-Type', record.imageMime || 'application/octet-stream');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Cache-Control', 'private, no-store');
    res.send(fileBuf);
  } catch {
    res.status(404).json({ error: 'Attachment file not found' });
  }
});

// Public: submit a new complaint (rate-limited, validated, magic-byte image check)
app.post('/api/complaints', complaintsWriteLimiter, async (req, res) => {
  try {
    const { category, title, description, imageDataUrl, imageName, context } = req.body || {};
    const cleanDescription = sanitizeText(description, 4000);
    if (!cleanDescription || cleanDescription.length < 3) {
      res.status(400).json({ error: 'Complaint description (3-4000 chars) is required' });
      return;
    }

    const cleanCategory = sanitizeText(category, 40);
    const finalCategory = VALID_COMPLAINT_CATEGORIES.has(cleanCategory) ? cleanCategory : 'other';
    const cleanTitle = sanitizeText(title, 140);
    const sanitizedUploadName = sanitizeText(imageName, 120).replace(/[^a-zA-Z0-9._-]/g, '_');

    const complaintId = `cmp_${Date.now()}_${crypto.randomInt(1000, 9999)}`;
    let savedImageFileName: string | undefined;
    let savedImageMime: string | undefined;

    if (imageDataUrl !== undefined && imageDataUrl !== null && imageDataUrl !== '') {
      if (typeof imageDataUrl !== 'string') {
        res.status(400).json({ error: 'Invalid image payload' });
        return;
      }

      const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(imageDataUrl);
      if (!match) {
        res.status(400).json({ error: 'Invalid image format. Only PNG, JPEG, WebP, or GIF images are allowed.' });
        return;
      }

      const declaredSubType = match[1].toLowerCase() === 'jpg' ? 'jpeg' : match[1].toLowerCase();
      const rawBase64 = match[2];
      const decodedBuf = Buffer.from(rawBase64, 'base64');

      if (decodedBuf.length === 0 || decodedBuf.length > MAX_IMAGE_BYTES) {
        res.status(413).json({ error: 'Attached image exceeds maximum allowed size (5 MB).' });
        return;
      }

      const detected = detectMagicImageType(decodedBuf);
      if (!detected || detected.mime !== `image/${declaredSubType}`) {
        logSecurityEvent('invalid_image_magic_bytes', req, { declaredSubType });
        res.status(400).json({ error: 'Uploaded file failed binary image content verification.' });
        return;
      }

      await ensureDataDirs();
      savedImageFileName = `${complaintId}.${detected.ext}`;
      savedImageMime = detected.mime;
      await fs.writeFile(path.join(UPLOADS_DIR, savedImageFileName), decodedBuf, { mode: 0o600 });
    }

    const now = new Date();
    const dateStamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;

    const record: StoredComplaint = {
      id: complaintId,
      ticketCode: `CMP-${dateStamp}-${crypto.randomInt(1000, 9999)}`,
      category: finalCategory,
      title: cleanTitle,
      description: cleanDescription,
      imageFileName: savedImageFileName,
      imageMime: savedImageMime,
      imageName: sanitizedUploadName || undefined,
      context: sanitizeComplaintContext(context),
      status: 'received',
      createdAt: now.toISOString(),
    };

    const existing = await readComplaintsStore();
    const updated = [record, ...existing];
    if (updated.length > 100) {
      const removed = updated.slice(100);
      for (const oldItem of removed) {
        if (oldItem.imageFileName) {
          await fs.unlink(path.join(UPLOADS_DIR, path.basename(oldItem.imageFileName))).catch(() => {});
        }
      }
    }
    await writeComplaintsStore(updated.slice(0, 100));

    // Do not return server file paths; return safe ticket receipt
    const { imageFileName: _omit, ...publicReceipt } = record;
    res.status(201).json({ complaint: publicReceipt });
  } catch (err: any) {
    console.error('Failed to save complaint:', err?.message || err);
    res.status(500).json({ error: 'Failed to save complaint' });
  }
});

// Admin-only: update complaint status
app.patch('/api/complaints/:id', requireAdmin, async (req, res) => {
  const targetId = req.params.id;
  if (!SAFE_COMPLAINT_ID_RE.test(targetId)) {
    res.status(400).json({ error: 'Invalid complaint ID' });
    return;
  }

  try {
    const nextStatus = req.body?.status;
    if (nextStatus !== 'received' && nextStatus !== 'in_review' && nextStatus !== 'resolved') {
      res.status(400).json({ error: 'Invalid complaint status' });
      return;
    }

    const existing = await readComplaintsStore();
    const idx = existing.findIndex((item) => item.id === targetId);
    if (idx === -1) {
      res.status(404).json({ error: 'Complaint not found' });
      return;
    }

    const updatedItem: StoredComplaint = { ...existing[idx], status: nextStatus };
    const updatedList = [...existing];
    updatedList[idx] = updatedItem;
    await writeComplaintsStore(updatedList);
    logSecurityEvent('complaint_status_updated', req, { complaintId: targetId, nextStatus });
    res.json({ complaint: toAdminComplaintDto(updatedItem) });
  } catch (err: any) {
    console.error('Failed to update complaint status:', err?.message || err);
    res.status(500).json({ error: 'Failed to update complaint status' });
  }
});

// Admin-only: delete complaint and remove uploaded file
app.delete('/api/complaints/:id', requireAdmin, async (req, res) => {
  const targetId = req.params.id;
  if (!SAFE_COMPLAINT_ID_RE.test(targetId)) {
    res.status(400).json({ error: 'Invalid complaint ID' });
    return;
  }

  try {
    const existing = await readComplaintsStore();
    const target = existing.find((item) => item.id === targetId);
    if (!target) {
      res.status(404).json({ error: 'Complaint not found' });
      return;
    }

    if (target.imageFileName) {
      await fs.unlink(path.join(UPLOADS_DIR, path.basename(target.imageFileName))).catch(() => {});
    }

    const filtered = existing.filter((item) => item.id !== targetId);
    await writeComplaintsStore(filtered);
    logSecurityEvent('complaint_deleted', req, { complaintId: targetId });
    res.json({ deleted: targetId, remaining: filtered.length });
  } catch (err: any) {
    console.error('Failed to delete complaint:', err?.message || err);
    res.status(500).json({ error: 'Failed to delete complaint' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// ==========================================
// 11. Dev & Production Server Routing + Global Error Handler
// ==========================================
async function startServer() {
  const httpServer = http.createServer(app);

  if (!isProd) {
    // Self-unregister any stale dev Service Worker left in the browser from earlier sessions
    app.get('/dev-sw.js', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      res.send(
        "self.addEventListener('install',()=>self.skipWaiting());" +
          "self.addEventListener('activate',(e)=>{e.waitUntil(caches.keys().then((ks)=>Promise.all(ks.map((k)=>caches.delete(k)))).then(()=>self.registration.unregister()));});"
      );
    });
    app.use('/@vite/client', (_req, res, next) => {
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      next();
    });

    const { createServer: createViteServer } = await import('vite');
    const isProxiedPreview = Boolean(process.env.K_SERVICE || process.env.DISABLE_HMR === 'true');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: isProxiedPreview ? false : { server: httpServer },
        hmr: !isProxiedPreview,
        watch: process.env.DISABLE_HMR === 'true' ? null : undefined,
      },
      plugins: [
        {
          name: 'safe-vite-client-ws-send',
          transform(code, id) {
            if (id.includes('vite/dist/client/client.mjs') || id.includes('@vite/client')) {
              let patched = code.replace(
                'ws.send(JSON.stringify(data));',
                'if (ws && ws.readyState === ws.OPEN) ws.send(JSON.stringify(data));'
              );
              if (isProxiedPreview) {
                patched = patched.replace(
                  'const socket = options.createConnection();',
                  'return;'
                );
              }
              return patched;
            }
            return null;
          },
        },
      ],
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API endpoint not found' });
        return;
      }
      res.sendFile(distIndexPath);
    });
  }

  // Hide stack traces and debug details in production
  app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    logSecurityEvent('unhandled_server_error', req, {
      message: typeof err?.message === 'string' ? err.message.slice(0, 120) : 'unknown',
    });
    if (!isProd) {
      console.error('Server error:', err);
    }
    if (res.headersSent) return;
    res.status(500).json({
      error: isProd ? 'Internal server error' : err?.message || 'Internal server error',
    });
  });

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`QC Lab Guide Server listening on port ${port} (${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err?.message || err);
  process.exit(1);
});
