import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Low } from 'lowdb';
import { JSONFileSync } from 'lowdb/node';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 5000;
const JWT_SECRET = 'phytocare_secret_2024_farming_app';
const SALT_ROUNDS = 10;

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// ─── JSON File Database (lowdb) ──────────────────────────────────────────────
const adapter = new JSONFileSync(join(__dirname, 'users.json'));
const db = new Low(adapter, { users: [] });
db.read();
if (!db.data) db.data = { users: [] };
db.write();
console.log('✅ JSON database ready (users.json)');

// ─── Helpers ──────────────────────────────────────────────────────────────────
function saveDB() {
  db.write();
}

function generateId() {
  return db.data.users.length > 0
    ? Math.max(...db.data.users.map(u => u.id)) + 1
    : 1;
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token.' });
    req.user = user;
    next();
  });
}

// ─── Routes ──────────────────────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Phytocare API is running 🌿', users: db.data.users.length });
});

// Register
app.post('/api/register', (req, res) => {
  db.read();
  const { name, phone, village, acres, crops, password } = req.body;

  if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required.' });
  if (!phone || !/^\d{10}$/.test(phone)) return res.status(400).json({ error: 'A valid 10-digit phone number is required.' });
  if (!password || password.length < 4) return res.status(400).json({ error: 'Password must be at least 4 characters.' });

  const exists = db.data.users.find(u => u.phone === phone);
  if (exists) return res.status(409).json({ error: 'This phone number is already registered. Please login.' });

  const passwordHash = bcrypt.hashSync(password, SALT_ROUNDS);
  const newUser = {
    id: generateId(),
    name: name.trim(),
    phone,
    village: village || '',
    acres: parseFloat(acres) || 0,
    crops: crops || [],
    passwordHash,
    createdAt: new Date().toISOString()
  };

  db.data.users.push(newUser);
  saveDB();

  const { passwordHash: _, ...userData } = newUser;
  const token = jwt.sign({ id: userData.id, phone }, JWT_SECRET, { expiresIn: '30d' });

  console.log(`✅ New farmer registered: ${userData.name} (${phone})`);
  res.status(201).json({ message: 'Registration successful!', token, user: userData });
});

// Login
app.post('/api/login', (req, res) => {
  db.read();
  const { phone, password } = req.body;

  if (!phone || !password) return res.status(400).json({ error: 'Phone and password are required.' });

  const user = db.data.users.find(u => u.phone === phone);
  if (!user) return res.status(401).json({ error: 'No account found with this phone number.' });

  const passwordMatch = bcrypt.compareSync(password, user.passwordHash);
  if (!passwordMatch) return res.status(401).json({ error: 'Incorrect password. Please try again.' });

  const { passwordHash: _, ...userData } = user;
  const token = jwt.sign({ id: user.id, phone: user.phone }, JWT_SECRET, { expiresIn: '30d' });

  console.log(`✅ Farmer logged in: ${user.name} (${user.phone})`);
  res.json({ message: 'Login successful!', token, user: userData });
});

// Get profile (protected)
app.get('/api/profile', authenticateToken, (req, res) => {
  db.read();
  const user = db.data.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  const { passwordHash: _, ...userData } = user;
  res.json({ user: userData });
});

// Update profile (protected)
app.put('/api/profile', authenticateToken, (req, res) => {
  db.read();
  const { name, village, acres, crops, password } = req.body;
  const userIndex = db.data.users.findIndex(u => u.id === req.user.id);
  if (userIndex === -1) return res.status(404).json({ error: 'User not found.' });

  const user = db.data.users[userIndex];
  if (name) user.name = name.trim();
  if (village !== undefined) user.village = village;
  if (acres !== undefined) user.acres = parseFloat(acres) || 0;
  if (crops) user.crops = crops;
  if (password && password.length >= 4) user.passwordHash = bcrypt.hashSync(password, SALT_ROUNDS);

  db.data.users[userIndex] = user;
  saveDB();
  res.json({ message: 'Profile updated successfully.' });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🌿 Phytocare API Server → http://localhost:${PORT}`);
  console.log(`   POST /api/register`);
  console.log(`   POST /api/login`);
  console.log(`   GET  /api/profile`);
  console.log(`   PUT  /api/profile`);
  console.log(`\n💾 User data stored in: backend/users.json\n`);
});
