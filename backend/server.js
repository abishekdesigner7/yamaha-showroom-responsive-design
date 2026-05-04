import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { db } from './db.js';
import { sendWhatsApp, buildFallbackLink } from './whatsapp.js';

const app = express();
const PORT = process.env.PORT || 3000;

const allowed = (process.env.ALLOWED_ORIGINS || '*').split(',').map(s => s.trim());
app.use(cors({ origin: allowed.includes('*') ? true : allowed }));
app.use(express.json({ limit: '32kb' }));
app.use((req, _res, next) => {
  req.clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress;
  next();
});

/* -------------------------------- helpers -------------------------------- */
function rowToVehicle(r) {
  if (!r) return null;
  const v = {
    slug: r.slug, name: r.name, category: r.category, series: r.series || null,
    img: r.image, price: r.price || null,
  };
  if (r.category === 'ev') {
    v.battery = r.battery; v.range = r.range_idc; v.topspeed = r.top_speed;
    v.isEV = true;
    if (r.is_soon) v.soon = true;
  } else {
    v.engine = r.engine; v.mileage = r.mileage; v.fuel = r.fuel;
  }
  return v;
}

function rowToSpec(r) {
  if (!r) return null;
  return {
    tagline:    r.tagline,
    highlights: JSON.parse(r.highlights || '[]'),
    engine:     JSON.parse(r.engine     || '{}'),
    dimensions: JSON.parse(r.dimensions || '{}'),
    chassis:    JSON.parse(r.chassis    || '{}'),
  };
}

/* --------------------------------- routes -------------------------------- */
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, ts: Date.now() });
});

app.get('/api/bikes', (_req, res) => {
  const rows = db.prepare(`SELECT * FROM vehicles WHERE category = 'motorcycle' ORDER BY sort_order, name`).all();
  res.json(rows.map(rowToVehicle));
});

app.get('/api/scooters', (_req, res) => {
  const rows = db.prepare(`SELECT * FROM vehicles WHERE category IN ('scooter','ev') ORDER BY category, sort_order, name`).all();
  const out = { scooter: [], ev: [] };
  for (const r of rows) out[r.category].push(rowToVehicle(r));
  res.json(out);
});

app.get('/api/vehicles/:slug', (req, res) => {
  const v = db.prepare(`SELECT * FROM vehicles WHERE slug = ?`).get(req.params.slug);
  if (!v) return res.status(404).json({ error: 'not_found' });
  const spec = db.prepare(`SELECT * FROM specs WHERE slug = ?`).get(req.params.slug);
  res.json({ vehicle: rowToVehicle(v), spec: rowToSpec(spec) });
});

/* ------------------------------- enquiries ------------------------------- */
const enquiryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  message: { error: 'rate_limited', detail: 'Too many enquiries from this IP. Try again in an hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

function validEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); }
function validPhone(s) { return /^[+\d\s\-()]{7,20}$/.test(s); }

app.post('/api/enquiries', enquiryLimiter, async (req, res) => {
  const { name, phone, email, interest, bike, message } = req.body || {};

  // Validate
  if (!name?.trim())            return res.status(400).json({ error: 'name_required' });
  if (!phone || !validPhone(phone)) return res.status(400).json({ error: 'phone_invalid' });
  if (!email || !validEmail(email)) return res.status(400).json({ error: 'email_invalid' });
  if (name.length > 120 || (message?.length || 0) > 1000)
    return res.status(400).json({ error: 'too_long' });

  const enquiry = {
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: String(email).trim().toLowerCase(),
    interest: interest ? String(interest).trim().slice(0, 30) : null,
    bike:     bike     ? String(bike).trim().slice(0, 80)     : null,
    message:  message  ? String(message).trim().slice(0, 1000): null,
  };

  // Send WhatsApp (or get fallback link)
  const wa = await sendWhatsApp(enquiry);

  // Persist
  const result = db.prepare(`
    INSERT INTO enquiries (name, phone, email, interest, bike, message, user_agent, ip, whatsapp_status, whatsapp_sid)
    VALUES (@name, @phone, @email, @interest, @bike, @message, @user_agent, @ip, @whatsapp_status, @whatsapp_sid)
  `).run({
    ...enquiry,
    user_agent: (req.headers['user-agent'] || '').slice(0, 300),
    ip: req.clientIp || null,
    whatsapp_status: wa.status,
    whatsapp_sid: wa.sid,
  });

  res.json({
    ok: true,
    id: result.lastInsertRowid,
    whatsapp: { status: wa.status, sid: wa.sid, fallbackUrl: wa.fallbackUrl, reason: wa.reason },
  });
});

/* --------------------------------- admin --------------------------------- */
function requireAdmin(req, res, next) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return res.status(503).json({ error: 'admin_disabled', detail: 'Set ADMIN_TOKEN in .env' });
  const supplied = req.headers['x-admin-token'] || req.query.token;
  if (supplied !== token) return res.status(401).json({ error: 'unauthorized' });
  next();
}

app.get('/api/admin/enquiries', requireAdmin, (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 50, 200);
  const rows = db.prepare(`SELECT * FROM enquiries ORDER BY id DESC LIMIT ?`).all(limit);
  res.json({ count: rows.length, enquiries: rows });
});

/* --------------------------------- start --------------------------------- */
app.listen(PORT, () => {
  console.log(`✅ JP Motors backend running on http://localhost:${PORT}`);
  console.log(`   GET  /api/bikes`);
  console.log(`   GET  /api/scooters`);
  console.log(`   GET  /api/vehicles/:slug`);
  console.log(`   POST /api/enquiries`);
  console.log(`   GET  /api/admin/enquiries  (header X-Admin-Token)`);
  if (!process.env.TWILIO_ACCOUNT_SID) {
    console.log(`\n⚠ Twilio not configured — enquiries will return wa.me fallback links.`);
    console.log(`  See .env.example to enable WhatsApp delivery.`);
  }
});
