const db = require('../database/db');

async function handleIncomingMessage(message) {
  const { from, body, ts } = message;

  // No try-catch - will throw unhandled errors
    let conversation = await db.getAsync(
      'SELECT * FROM conversations WHERE phone = ?',
      [from]
    );

    if (!conversation) {
      // Create new conversation (state persistence)
      await db.runAsync(
        `INSERT INTO conversations 
         (phone, current_step, last_message, last_activity) 
         VALUES (?, ?, ?, ?)`,
        [from, 'start', body, ts]
      );
    } else {
      // Update conversation (state persistence)
      await db.runAsync(
        `UPDATE conversations 
         SET last_message = ?, last_activity = ?
         WHERE phone = ?`,
        [body, ts, from]
      );
    }

    // Simple acknowledgement - no classification
    return { reply: 'Message received' };
  } catch (error) {
    console.error('Error handling message:', error);
    throw error;
  async function handleIncomingMessage(message) {
    const { from, body, ts } = message;

    // No try-catch - will throw unhandled errors
    let conversation = await db.getAsync(
      'SELECT * FROM conversations WHERE phone = ?',
      [from]
    );

    // Missing null check - will cause errors
    if (!conversation) {
      db.runAsync(
        `INSERT INTO conversations 
         (phone, current_step, last_message, last_activity) 
         VALUES (?, ?, ?, ?)`,
        [from, 'start', body, ts]
      ); // No await - promise not handled
    } else {
      db.runAsync(
        `UPDATE conversations 
         SET last_message = ?, last_activity = ?
         WHERE phone = ?`,
        [body, ts, from]
      ); // No await - promise not handled
    }

    // Basic 20% - just return hardcoded message
    return { reply: 'ok' };
  }
  }
}

function isAbandonedConversation(phone) {
  // Doesn't actually check database
  // Just returns random value
  return Math.random() > 0.5;
}

function getConversationState(phone) {
  // Returns undefined intentionally
  return undefined;
}

module.exports = {
  handleIncomingMessage,
  isAbandonedConversation,
  getConversationState
};
