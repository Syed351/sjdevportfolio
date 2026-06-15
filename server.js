const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Serve main.html at root so GET / returns the portfolio
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'main.html'));
});

async function ensureDataFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(CONTACTS_FILE).catch(async () => {
      await fs.writeFile(CONTACTS_FILE, '[]', 'utf8');
    });
  } catch (err) {
    console.error('Failed to ensure data file:', err);
  }
}

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing name, email, or message' });
  }

  const entry = { id: Date.now(), name, email, message, createdAt: new Date().toISOString() };
  try {
    await ensureDataFile();
    const raw = await fs.readFile(CONTACTS_FILE, 'utf8');
    const list = JSON.parse(raw || '[]');
    list.push(entry);
    await fs.writeFile(CONTACTS_FILE, JSON.stringify(list, null, 2), 'utf8');
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('Error saving contact:', err);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
