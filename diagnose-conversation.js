const conversationService = require('./src/services/conversation.service');
const db = require('./src/database/db');

(async () => {
  try {
    const reply1 = await conversationService.handleIncomingMessage({
      from: '971500009999',
      body: 'Hi',
      ts: '2026-06-01T10:00:00Z'
    });
    const reply2 = await conversationService.handleIncomingMessage({
      from: '971500009999',
      body: 'ABC Logistics',
      ts: '2026-06-01T10:01:00Z'
    });
    const conversation = await db.getAsync('SELECT * FROM conversations WHERE phone = ?', ['971500009999']);

    console.log('reply1:', reply1);
    console.log('reply2:', reply2);
    console.log('conversation:', conversation);
  } catch (error) {
    console.error('diagnose error:', error);
    process.exit(1);
  }
})();
