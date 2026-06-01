require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const webhookRoutes = require('./routes/webhook.routes');
const db = require('./database/db');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/webhook', webhookRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ reply: 'Sorry, there was an error processing your request.' });
});

app.listen(port, () => {
  console.log(`WhatsApp Lead Triage Chatbot listening on port ${port}`);
});
