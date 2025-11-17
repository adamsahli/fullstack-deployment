const express = require('express');

const app = express();
const PORT = process.env.PORT || 5001;

// Simple ping endpoint
app.get('/api/ping', (_req, res) => {
  res.json({ message: 'pong' });
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
