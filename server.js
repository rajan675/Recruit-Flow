import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory candidate store
let candidates = [
  { id: 1, name: 'Alice Kumar', email: 'alice@example.com', skills: ['Node','React'], experience: 1, status: 'Applied', addedAt: new Date() },
  { id: 2, name: 'Rahul Mehta', email: 'rahul@example.com', skills: ['MongoDB','Express'], experience: 2, status: 'Shortlisted', addedAt: new Date() }
];
let nextId = 3;

// API routes
app.get('/api/candidates', (req, res) => {
  res.json(candidates.sort((a,b) => new Date(b.addedAt) - new Date(a.addedAt)));
});

app.post('/api/candidates', (req, res) => {
  const { name, email, skills, experience } = req.body;
  const item = { id: nextId++, name: name||'Unknown', email: email||'', skills: Array.isArray(skills)?skills:(skills?skills.split(',').map(s=>s.trim()):[]), experience: Number(experience)||0, status: 'Applied', addedAt: new Date() };
  candidates.push(item);
  res.status(201).json(item);
});

app.put('/api/candidates/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const c = candidates.find(x => x.id === id);
  if(!c) return res.status(404).json({ message: 'Not found' });
  c.status = status;
  res.json(c);
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// fallback to index.html for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
