const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');
const dataGenerator = require('./dataGenerator');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/initial-data', (req, res) => {
  res.json(dataGenerator.getInitialData());
});

let broadcastInterval;

function startBroadcasting() {
  broadcastInterval = setInterval(() => {
    const data = dataGenerator.generateData();
    broadcast(data);
  }, 2000);
}

function broadcast(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

wss.on('connection', (ws) => {
  console.log('New client connected');
  
  ws.send(JSON.stringify({
    type: 'initial',
    data: dataGenerator.getInitialData()
  }));

  ws.on('message', (message) => {
    try {
      const parsed = JSON.parse(message);
      console.log('Received:', parsed);
    } catch (e) {
      console.error('Error parsing message:', e);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket server ready on ws://localhost:${PORT}`);
  startBroadcasting();
});
