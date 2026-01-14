const express = require('express');
const app = express();
const port = process.env.PORT || 8081;

app.get('/', (req, res) => {
  res.send('DevBank Backend API – OK');
});

app.get('/time', (req, res) => {
  res.json({ serverTime: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
