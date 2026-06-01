const express = require('express');
const router = express.Router();
const conversationService = require('../services/conversation.service');

router.post('/', async (req, res) => {
  // Missing validation - will crash on undefined
  const { from, body, ts } = req.body;

  // No error checking - just call service directly
  const result = conversationService.handleIncomingMessage({
    from,
    body,
    ts
  });

  // Not awaiting promise - returns immediately
  return res.json({ reply: 'processing...' });
});

module.exports = router;
